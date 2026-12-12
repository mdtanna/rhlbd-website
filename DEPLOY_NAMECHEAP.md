# Auto-deploy to Namecheap from GitHub

After this one-time setup, every push to `main` updates the live site by itself:

1. GitHub runs the tests (`tests` workflow).
2. If they pass, the `deploy` workflow builds the site and uploads it to Namecheap over SSH.
3. On the server it runs `php artisan migrate --force` and refreshes the caches.

The server's `.env`, `storage/` (uploaded photos, logs) and `public/storage` are **never touched**.

You can also deploy by hand: GitHub → **Actions** → **deploy** → **Run workflow**.

---

## 1. Back up the live site

Before the first auto-deploy:

- cPanel → **File Manager** → compress the site folder → download the zip.
- cPanel → **phpMyAdmin** → select the database → **Export** → download the `.sql` file.

## 2. Turn on SSH and add a deploy key

Namecheap shared hosting uses SSH on port **21098**.

On your PC (PowerShell), make a key just for deploys (no passphrase):

```powershell
ssh-keygen -t ed25519 -C "github-deploy" -f "$HOME\.ssh\rhlbd_deploy" -N '""'
```

This makes two files:

- `rhlbd_deploy.pub`: the public key, which goes to Namecheap.
- `rhlbd_deploy`: the private key, which goes to GitHub. Never share it anywhere else.

In cPanel → **SSH Access** → **Manage SSH Keys** → **Import Key**: paste the contents of
`rhlbd_deploy.pub`, save, then click **Manage** → **Authorize**.

Test it from your PC (use your cPanel username and server name, found in cPanel's right sidebar
or in the Namecheap welcome email, e.g. `server123.web-hosting.com`):

```powershell
ssh -i "$HOME\.ssh\rhlbd_deploy" -p 21098 CPANELUSER@SERVER.web-hosting.com
```

## 3. Find the folders on the server

While logged in over SSH (or in cPanel → **Terminal**):

```bash
pwd          # your home folder, e.g. /home/CPANELUSER
ls           # find the folder that has "artisan" in it
php -v       # must say 8.3 or newer
```

Your site uses one of two layouts:

**A. The Laravel folder is outside `public_html`** (e.g. `/home/CPANELUSER/rhlbd`), and
`public_html/index.php` was edited to point at it. Then:

- `DEPLOY_PATH` = `/home/CPANELUSER/rhlbd`
- `DEPLOY_PUBLIC_PATH` = `/home/CPANELUSER/public_html`

**B. The domain's document root points at the Laravel `public` folder** (set in cPanel →
**Domains**). Then:

- `DEPLOY_PATH` = the Laravel folder
- leave `DEPLOY_PUBLIC_PATH` unset

If `php -v` shows an older PHP than 8.3, find the 8.3 one (`ls /opt/alt/php83/usr/bin/php`) and set
`PHP_BIN` to it.

## 4. Add the GitHub secrets

GitHub → the repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
(You need admin access to the repository for this.)

| Secret               | Value                                                                      | Required    |
| -------------------- | -------------------------------------------------------------------------- | ----------- |
| `SSH_HOST`           | e.g. `server123.web-hosting.com`                                           | yes         |
| `SSH_USER`           | your cPanel username                                                       | yes         |
| `SSH_PRIVATE_KEY`    | the whole contents of the `rhlbd_deploy` file (the one **without** `.pub`) | yes         |
| `DEPLOY_PATH`        | the Laravel folder, see step 3                                             | yes         |
| `DEPLOY_PUBLIC_PATH` | `public_html` path, only for layout A                                      | no          |
| `SSH_PORT`           | only if not `21098`                                                        | no          |
| `PHP_BIN`            | only if `php -v` is older than 8.3                                         | no          |
| `SSH_KNOWN_HOSTS`    | output of `ssh-keyscan -p 21098 SERVER.web-hosting.com`                    | recommended |

`SSH_KNOWN_HOSTS` lets GitHub check it is really talking to your server. Without it, the deploy
still works but shows a warning.

## 5. First deploy

1. GitHub → **Actions** → **deploy** → **Run workflow** → `main`.
2. When it is green, log in over SSH and run these **once** (they add the new data this version needs):

```bash
cd DEPLOY_PATH
php artisan db:seed --class=TeamMemberSeeder --force
```

Only if the live site had no Projects page before (the `projects` table was just created):

```bash
php artisan db:seed --class=ProjectSeeder --force
```

Never run plain `php artisan db:seed` or `php artisan migrate:fresh` on the live site:
`migrate:fresh` deletes all data.

## If something goes wrong

- The workflow page in **Actions** shows which step failed and why.
- If the site is stuck on "Service Unavailable" (maintenance mode): `cd DEPLOY_PATH && php artisan up`
- To go back to an older version: GitHub → **Actions** → **deploy** → **Run workflow** only deploys
  `main`, so revert the bad commit on `main` and push; or restore the backup from step 1.
