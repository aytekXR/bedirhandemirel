# Yayınlama Rehberi / Deployment Guide

- [🇹🇷 Türkçe — Bedirhan için](#türkçe)
- [🇬🇧 English — for Bedirhan](#english)
- [⚙️ Operator setup (one time, technical)](#operator-setup)

---

<a id="türkçe"></a>

# 🇹🇷 Türkçe — sunucuya hiç girmeden içerik hazırlamak

Sunucuya bağlanmanıza, terminal kullanmanıza veya şifre girmenize gerek yok.
Tarayıcınızdan **github.com** üzerinde çalışırsınız; değişiklikleriniz depoya kaydedilir ve
sunucu yöneticisi (operatör) tek bir komutla siteyi günceller.

Deponuz: **https://github.com/aytekXR/bedirhandemirel**

> ⚠️ Bu depo **herkese açıktır** (public). Yüklediğiniz her şeyi herkes görebilir. Sadece
> yayınlamak istediğiniz işleri koyun — özel dosya, sözleşme, müşteri sırrı koymayın.

## Nasıl çalışır

```
Siz GitHub'da klasör eklersiniz  →  Değişiklik depoya kaydedilir
                                 →  Operatör sunucuda yayınlama komutunu çalıştırır
                                 →  Site güncellenir (~1-2 dakika derleme)
```

Yani: değişikliğinizi yaptıktan sonra operatöre haber verin; site otomatik olarak
kendi kendine güncellenmez.

## Yeni proje ekleme (adım adım, sadece tarayıcı)

Önce projenizi nasıl hazırlayacağınızı okuyun: **[`ADDING-PROJECTS.md`](ADDING-PROJECTS.md)**.
Burada sadece **depoya yükleme** kısmı var.

1. **https://github.com/aytekXR/bedirhandemirel** adresine gidin ve GitHub hesabınızla giriş yapın.
2. `content` → `projects` klasörüne tıklayın. Mevcut projeleri burada görürsünüz.
3. Sağ üstteki **`Add file`** → **`Upload files`** düğmesine basın.
4. Bilgisayarınızda hazırladığınız **proje klasörünü** (içinde `project.json`, `cover.jpg` ve
   `gallery/` olan klasör) sürükleyip bu sayfaya bırakın. GitHub klasörü olduğu gibi yükler.
5. Sayfanın altındaki kutuya ne yaptığınızı kısaca yazın (örn. `yeni proje: kahve ambalajı`).
6. Yeşil **`Commit changes`** düğmesine basın.
7. **Operatöre haber verin** — yayınlama komutunu çalıştırdığında projeniz
   https://bedirhandemirel.beyondkaira.com adresinde görünecek.

## Yazı düzeltme (tarayıcıdan)

1. Düzeltmek istediğiniz `project.json` dosyasına GitHub'da tıklayın.
2. Sağ üstteki **kalem simgesine** (✏️ Edit) basın.
3. Yazıyı düzeltin. **JSON kurallarına dikkat edin** — virgül ve tırnak hataları siteyi
   bozar (bkz. [`ADDING-PROJECTS.md`](ADDING-PROJECTS.md) bölüm 7).
4. Aşağıdaki **`Commit changes`** düğmesine basın.

## Proje silme (tarayıcıdan)

1. Silmek istediğiniz projenin klasörüne girin.
2. Klasördeki her dosyayı tek tek açıp sağ üstteki **çöp kutusu** simgesiyle silin
   (GitHub web arayüzü klasörü tek seferde silemez; tüm dosyalar silinince klasör de gider).
3. Her silme işleminden sonra **`Commit changes`** deyin.

## Görsel değiştirme

Aynı isimli yeni dosyayı yükleyin (örn. yeni bir `cover.jpg`). GitHub eskisinin üzerine yazar.

## ❗ Bir hata yaparsanız ne olur?

**Site çökmez.** Yayınlama komutu siteyi yeniden derler; `project.json` bozuksa **derleme
başarısız olur ve eski, çalışan site yayında kalır.** Yani kırık bir JSON siteyi asla
karartmaz — sadece yeni projeniz görünmez.

Değişikliğiniz yayınlandıktan sonra sitede görünmüyorsa, büyük ihtimalle `project.json`
bozuktur. Dosyayı https://jsonlint.com adresine yapıştırıp kontrol edin, düzeltin, tekrar
commit edin ve operatöre haber verin.

---

<a id="english"></a>

# 🇬🇧 English — preparing content without touching the server

You never log into the server, never open a terminal, never type a password. You work on
**github.com** in your browser; your changes land in the repository, and the operator publishes
them with a single command on the server.

Your repository: **https://github.com/aytekXR/bedirhandemirel**

> ⚠️ This repository is **public** — anyone can see everything you upload. Only put work in it
> that you're happy to publish. No private files, contracts, or client secrets.

## How it works

```
You add a folder on GitHub  →  The change is saved in the repository
                            →  The operator runs the deploy command on the server
                            →  The site updates (~1-2 minutes of build time)
```

So: after making your change, let the operator know — the site does not republish itself
automatically.

## Adding a project (browser only)

First read how to prepare the project itself: **[`ADDING-PROJECTS.md`](ADDING-PROJECTS.md)**.
This section is only about **getting it into the repository**.

1. Go to **https://github.com/aytekXR/bedirhandemirel** and sign in.
2. Click into `content` → `projects`.
3. Press **`Add file`** → **`Upload files`** (top right).
4. **Drag your project folder** (the one containing `project.json`, `cover.jpg` and `gallery/`)
   onto the page. GitHub uploads the whole folder as-is.
5. Write a short note at the bottom of the page (e.g. `new project: coffee packaging`).
6. Press the green **`Commit changes`**.
7. **Tell the operator** — once they run the deploy command, your project appears at
   https://bedirhandemirel.beyondkaira.com.

## Editing text (browser only)

1. Click the `project.json` you want to change.
2. Press the **pencil icon** (✏️ Edit) at the top right.
3. Edit the text. **Mind the JSON rules** — a stray comma or a curly quote breaks it
   (see [`ADDING-PROJECTS.md`](ADDING-PROJECTS.md), section 7).
4. Press **`Commit changes`**.

## Removing a project

Open the project's folder, delete each file with the **trash icon** (the GitHub web UI can't
delete a whole folder at once — once every file is gone, the folder disappears too), committing
each time.

## Replacing an image

Upload a new file with the same name (e.g. a new `cover.jpg`). GitHub overwrites the old one.

## ❗ What if you make a mistake?

**The site will not go down.** The deploy command rebuilds the site; if your `project.json` is
broken, **the build fails and the previous, working site keeps serving.** A broken JSON file can
never black out the site — your new project simply won't appear.

If your change isn't live after a deploy, your `project.json` is almost certainly malformed.
Paste it into https://jsonlint.com, fix what it flags, commit again, and tell the operator.

---

<a id="operator-setup"></a>

# ⚙️ Operator setup

This is for the person with server access, not for Bedirhan.

## The topology (nginx + systemd)

The app runs as systemd unit **`bedirhan-portfolio-nginx`** (`next start -p 3200
-H 127.0.0.1`), fronted by **nginx on the host**, which terminates TLS for
`bedirhandemirel.beyondkaira.com` and proxies to the private loopback port. Because the app
binds `127.0.0.1` only, `:3200` is unreachable from the internet by construction. Install
runbook: **`deploy/INSTALL.md`**. The live checkout is
**`/home/aytek/repo/depricated/bedo`**.

The old cron-based flow (`serve.sh` @reboot launcher + `auto-deploy.sh` 5-minute GitHub
poller, app on `0.0.0.0`, shared containerised Caddy in front) is **retired and deleted** —
systemd handles boot and supervision now, and any stale crontab lines pointing at the old
`/home/aytek/repo/bedo` path are dead and should be removed (`crontab -e`).

## Publishing a change

One command, on the server:

```bash
cd /home/aytek/repo/depricated/bedo
DEPLOY_PULL=1 ./scripts/deployment.sh      # pull origin/main, build, restart, health-gate
```

(`npm run deploy` is an alias for `scripts/deployment.sh`; add `--check` for a dry run that
changes nothing.)

### Safety properties

- **Build inside a stop window.** `next build` never runs underneath the live server (that
  causes chunk-mismatch 500s); the script stops the unit first.
- **A failed build cannot take the site down.** The previous `.next` is snapshotted to
  `.next.bak` and restored — and the old build restarted and re-health-checked — if the build,
  the restart, or the health gate fails.
- **The health gate is real.** It requires HTTP 200 **and** the body to contain
  `Bedirhan Demirel` (baked into every page from `lib/site.ts`) — a 200 error page does not
  pass.
- **It hard-resets to `origin/main`** when `DEPLOY_PULL=1` — the server checkout is a mirror of
  GitHub, never a place to edit. Don't commit content on the server; it will be discarded.

The default `STOP_CMD`/`START_CMD` use `sudo systemctl stop/start bedirhan-portfolio-nginx`,
so run the script as the owner (or grant a scoped sudoers rule for those two unit actions).
Every knob (health URL, timeouts, branch, npm-ci policy) is documented in the header of
`scripts/deployment.sh`.
