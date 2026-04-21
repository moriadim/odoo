#!/bin/bash

# VetCloud Provisioning Script
# Arguments: $1:subdomain, $2:email, $3:password, $4:fullName, $5:phone

SUBDOMAIN=$1
USER_EMAIL=$2
USER_PASS=$3
FULL_NAME=$4
PHONE=$5

DOMAIN="vetcloud.app" # Change this to your real domain
TEMPLATE_DB="odoo_template_vet"
NEW_DB="vet_${SUBDOMAIN}"
SOURCE_VPS_IP="YOUR_SOURCE_VPS_IP" # Update this

echo "--- Starting Provisioning for $SUBDOMAIN ---"

# 1. Clone Database (Assuming local postgres for simplicity, update if remote)
# If remote: ssh root@$SOURCE_VPS_IP "pg_dump -U odoo $TEMPLATE_DB" | psql -U odoo $NEW_DB
echo "Cloning Database..."
sudo -u postgres createdb -T $TEMPLATE_DB $NEW_DB

# 2. Update Admin Password and Login in the new DB
# Odoo password hashing might be needed, but Odoo 14+ uses PBKDF2. 
# It's safer to use a python script or Odoo's internal API to set the password.
# For simplicity, we set the login and a clear text password if you have a bypass, 
# or use odoo-bin to update.
echo "Updating Admin credentials..."
sudo -u postgres psql -d $NEW_DB -c "UPDATE res_users SET login='$USER_EMAIL', password='$USER_PASS' WHERE id=2;" # ID 2 is usually the main admin
sudo -u postgres psql -d $NEW_DB -c "UPDATE res_partner SET name='$FULL_NAME', phone='$PHONE', email='$USER_EMAIL' WHERE id=3;" # ID 3 is usually the partner for ID 2

# 3. Create Nginx Config for the Subdomain
echo "Configuring Nginx..."
NGINX_CONF="/etc/nginx/sites-available/${SUBDOMAIN}.${DOMAIN}"
sudo bash -c "cat <<EOF > $NGINX_CONF
server {
    listen 80;
    server_name ${SUBDOMAIN}.${DOMAIN};

    proxy_read_timeout 720s;
    proxy_connect_timeout 720s;
    proxy_send_timeout 720s;

    # Add Headers for Odoo
    proxy_set_header X-Forwarded-Host \$host;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
    proxy_set_header X-Real-IP \$remote_addr;

    location / {
        proxy_pass http://localhost:8069; # Update with your Odoo port
        proxy_redirect off;
    }

    # Common Odoo static files optimization
    location ~* /web/static/ {
        proxy_cache_valid 200 60m;
        proxy_buffering on;
        expires 864000;
        proxy_pass http://localhost:8069;
    }
}
EOF"

sudo ln -s $NGINX_CONF /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 4. Request SSL Certificate via Let's Encrypt
echo "Requesting SSL..."
sudo certbot --nginx -d "${SUBDOMAIN}.${DOMAIN}" --non-interactive --agree-tos --email "admin@${DOMAIN}"

# 5. Optional: Send confirmation email to the user that their system is ready
# (Can be handled by the Next.js API after script finishes)

echo "--- Provisioning Complete for $SUBDOMAIN ---"
