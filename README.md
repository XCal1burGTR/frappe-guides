# Frappe-Post-Installation-Configuration-Guide



-----

````markdown
# Frappe Post-Installation & Configuration Guide

This guide covers enabling Developer Mode, setting up Production (Nginx/Supervisor), configuring Multitenancy, and installing SSL certificates.

---

## 1. Enable Developer Mode
To ensure changes made to DocTypes, Reports, etc., are saved to the app repository, Developer Mode must be enabled.

### Option A: Using Bench CLI (Recommended)
Run this command inside your bench folder:
```bash
bench set-config -g developer_mode 1
````

### Option B: Manual Configuration

You can manually edit the `site_config.json` file located at `frappe-bench/sites/[site-name]/site_config.json`.

Add `"developer_mode": 1` inside the JSON object:

```json
{
  "developer_mode": 1,
  ...
}
```

### Post-Configuration Steps

After enabling developer mode, clear the cache and install development dependencies:

```bash
# Clear Cache
bench --site [site-name] clear-cache

# Install Development Dependencies
bench setup requirements --dev
```

-----

## 2\. Production Setup (Ubuntu Server Only)

### For Frappe 15

Frappe 15 requires explicit scheduler enablement and maintenance mode adjustments.

```bash
# Enable Scheduler
bench --site [site-name] enable-scheduler

# Disable Maintenance Mode
bench --site [site-name] set-maintenance-mode off

# Setup Production Config
sudo bench setup production [frappe-user]

# Setup NGINX
bench setup nginx

# Restart Supervisor and Services
sudo supervisorctl restart all
sudo bench setup production [frappe-user]
```

### For Frappe 14

The process is slightly more streamlined for version 14.

```bash
# Setup Production Config
sudo bench setup production [frappe-user]

# Setup NGINX
bench setup nginx

# Restart Supervisor
sudo supervisorctl restart all
```

### Troubleshooting Production Errors

If you face specific component errors, try re-initializing them individually:

```bash
bench setup socketio
bench setup supervisor
bench setup redis
sudo supervisorctl reload
```

-----

## 3\. Manual Production Configuration

**Use Case:** If you are setting up a second bench or need custom port configurations (Port-based Multitenancy).

**1. Install & Setup Supervisor:**

```bash
sudo apt -y install supervisor
bench setup supervisor
sudo ln -s `pwd`/config/supervisor.conf /etc/supervisor/conf.d/[folder_name].conf
```

**2. Setup NGINX & Ports:**

```bash
bench setup nginx
```

**3. Edit NGINX Config for Custom Ports:**
If running multiple sites on different ports (e.g., Site 2 on Port 81, Site 3 on Port 82):

```bash
sudo nano config/nginx.conf
# Manually change 'listen 80;' to 'listen 81;' etc.
```

**4. Link Config and Reload:**

```bash
sudo ln -s `pwd`/config/nginx.conf /etc/nginx/conf.d/[folder_name].conf
sudo service nginx reload
sudo supervisorctl reload
```

-----

## 4\. DNS Based Multitenancy

This allows you to host multiple sites on the same port (80/443), routed automatically based on the hostname (e.g., `site1.com`, `site2.com`).

**1. Enable DNS Multitenancy:**

```bash
bench config dns_multitenant on
```

**2. Apply Changes:**

```bash
bench setup nginx
sudo service nginx reload
```

> **Note:** Ensure you have created an **A Record** in your DNS provider (e.g., GoDaddy, Cloudflare) pointing your domain to the server IP.

-----

## 5\. SSL Configuration (Let's Encrypt)

### Prerequisites (First Time Setup)

If this is the first time installing SSL on this server, install Certbot and dependencies:

```bash
sudo apt-get install software-properties-common
sudo snap install core; sudo snap refresh core
sudo apt-get update
sudo snap install --classic certbot
sudo apt-get install python3-certbot-nginx
```

### Generate Certificate

Run this command to generate and install the certificate for your site:

```bash
sudo -H bench setup lets-encrypt [site-name]
```

### Alternative: Manual Certbot (Advanced Users)

If you prefer managing Nginx configurations manually without Bench:

```bash
sudo certbot --nginx
```

