---
title: Post-installation configuration
sidebar_position: 1
---

# Post-installation configuration

Covers developer mode, production setup (nginx and supervisor), multitenancy and SSL. It assumes you finished the [version 14](../install/frappe-14-ubuntu-22-04) or [version 15](../install/frappe-15-ubuntu-24-04) install guide and are inside the bench folder (`cd ~/frappe-bench`).

## 1. Enable developer mode

Developer mode saves changes to DocTypes, reports and similar into the app repository, so you can commit them.

:::danger Development only
Do not leave developer mode on in a production site.
:::

### Option A: bench command (recommended)

```bash
bench set-config -g developer_mode 1
```

`-g` sets it for every site on the bench. For one site only:

```bash
bench --site [site-name] set-config developer_mode 1
```

### Option B: edit the config file

Edit `sites/[site-name]/site_config.json` and add `"developer_mode": 1`:

```json
{
  "developer_mode": 1
}
```

Keep the other keys that are already in the file.

### After enabling

```bash
bench --site [site-name] clear-cache
bench setup requirements --dev
```

## 2. Production setup (Ubuntu server only)

First let nginx read the site files. The bench folder lives in your home directory, and nginx needs to traverse it:

```bash
chmod -R o+rx /home/[frappe-user]
```

:::warning Security
This makes your whole home directory readable by every user on the server. On a shared machine, use a dedicated user for Frappe.
:::

### Frappe 15

```bash
# Enable the scheduler and turn maintenance mode off
bench --site [site-name] enable-scheduler
bench --site [site-name] set-maintenance-mode off

# Production config, nginx, then restart
sudo bench setup production [frappe-user]
bench setup nginx
sudo supervisorctl restart all
sudo bench setup production [frappe-user]
```

The second `setup production` is part of the original author's working sequence. It is a common workaround when the first run leaves nginx or supervisor half configured. Not independently tested here.

### Frappe 14

```bash
sudo bench setup production [frappe-user]
bench setup nginx
sudo supervisorctl restart all
```

### Production errors

If one component fails, set it up again on its own:

```bash
bench setup socketio
bench setup supervisor
bench setup redis
sudo supervisorctl reload
```

## 3. Manual production setup (a second bench, custom ports)

Use this for port-based multitenancy: a second bench on the same server, with each bench on its own port.

**1. Install and set up supervisor**

```bash
sudo apt -y install supervisor
bench setup supervisor
sudo ln -s `pwd`/config/supervisor.conf /etc/supervisor/conf.d/[folder_name].conf
```

**2. Generate the nginx config**

```bash
bench setup nginx
```

**3. Change the port**

If the second bench should listen on port 81, the third on 82, and so on:

```bash
sudo nano config/nginx.conf
# change 'listen 80;' to 'listen 81;'
```

**4. Link the config and reload**

```bash
sudo ln -s `pwd`/config/nginx.conf /etc/nginx/conf.d/[folder_name].conf
sudo service nginx reload
sudo supervisorctl reload
```

## 4. DNS-based multitenancy

Host several sites on the same port (80 or 443). Nginx routes each request by hostname, for example `site1.com` and `site2.com`.

**1. Turn it on**

```bash
bench config dns_multitenant on
```

**2. Name each site after its domain**

The site folder name must equal the hostname:

```bash
bench new-site site2.com
```

**3. Apply**

```bash
bench setup nginx
sudo service nginx reload
```

:::note DNS record
Create an **A record** at your DNS provider (GoDaddy, Cloudflare and so on) that points each domain to the server IP.
:::

## 5. SSL with Let's Encrypt

`bench setup lets-encrypt` needs DNS multitenancy (section 4) turned on, a real domain (not `.local`), and an A record already pointing at the server.

### First-time setup: install Certbot

```bash
sudo apt-get update
sudo snap install core
sudo snap refresh core
sudo snap install --classic certbot
sudo ln -s /snap/bin/certbot /usr/bin/certbot
```

:::note Changed from the original guide
The original also installed `python3-certbot-nginx` with apt. Mixing the apt plugin with the snap Certbot is a known source of errors, and the snap Certbot already includes the nginx plugin, so that line is removed. The `ln -s` step follows the Certbot project's own instructions. Not tested here.
:::

### Get the certificate

```bash
sudo -H bench setup lets-encrypt [site-name]
```

### Alternative: Certbot directly

If you prefer to manage nginx yourself:

```bash
sudo certbot --nginx
```

## Still to verify

- The Frappe 15 double `setup production` sequence on a clean server.
- The snap Certbot flow with `bench setup lets-encrypt`.
