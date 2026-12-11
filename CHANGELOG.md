# Changelog

Generated at release time from the diff between the previous and current
build. Tool changes are listed individually; everything else is summarised
by area.

## v10.5.3 — 2026-12-11

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Bundled agent skills: `skills/headless/VERSION`

## v10.5.2 — 2026-12-11

### Operations

- Changed the input schema of `hosting_backups_create`
- Changed the input schema of `hosting_backups_list-requests`
- Changed the input schema of `hosting_backups_list-restores`
- Changed the input schema of `hosting_backups_list-snapshots`
- Changed the input schema of `hosting_cache_clear-website`
- Changed the input schema of `hosting_cache_status`
- Changed the input schema of `hosting_cache_toggle-cacheless`
- Changed the input schema of `hosting_cache_toggle-website`
- Changed the input schema of `hosting_cdn_disable`
- Changed the input schema of `hosting_cdn_enable`
- Changed the input schema of `hosting_cdn_purge-cache`
- Changed the input schema of `hosting_cdn_status`
- Changed the input schema of `hosting_websites_generate-images`
- Changed the input schema of `hosting_websites_image-generation-result`
- Changed the input schema of `hosting_cron-jobs_list`
- Changed the input schema of `hosting_cron-jobs_create`
- Changed the input schema of `hosting_cron-jobs_delete`
- Changed the input schema of `hosting_cron-jobs_output`
- Changed the input schema of `hosting_databases_change-password`
- Changed the input schema of `hosting_databases_list`
- Changed the input schema of `hosting_databases_create`
- Changed the input schema of `hosting_databases_delete`
- Changed the input schema of `hosting_databases_create-remote-connection`
- Changed the input schema of `hosting_databases_delete-remote-connection`
- Changed the input schema of `hosting_databases_list-remote-connections`
- Changed the input schema of `hosting_databases_repair`
- Changed the input schema of `hosting_databases_setup-website`
- Changed the input schema of `hosting_databases_phpmyadmin-link`
- Changed the input schema of `hosting_domains_list-website-parked`
- Changed the input schema of `hosting_domains_create-website-parked`
- Changed the input schema of `hosting_domains_delete-website-parked`
- Changed the input schema of `hosting_domains_list-website-subdomains`
- Changed the input schema of `hosting_domains_create-website-subdomain`
- Changed the input schema of `hosting_files_list-website-and-directories`
- Changed the input schema of `hosting_files_website-content`
- Changed the input schema of `hosting_git_list-auto-deployments`
- Changed the input schema of `hosting_git_auto-deployment-settings`
- Changed the input schema of `hosting_git_update-auto-deployment-settings`
- Changed the input schema of `hosting_git_delete-auto-deployment-settings`
- Changed the input schema of `hosting_git_auto-deployment-logs`
- Changed the input schema of `hosting_git_deploy-website-repository`
- Changed the input schema of `hosting_git_list-website-repositories`
- Changed the input schema of `hosting_git_ssh-public-key`
- Changed the input schema of `hosting_git_generate-ssh-key`
- Changed the input schema of `hosting_malware_list-files`
- Changed the input schema of `hosting_malware_show-scan-overview`
- Changed the input schema of `hosting_nodejs_list-builds`
- Changed the input schema of `hosting_nodejs_start-build`
- Changed the input schema of `hosting_nodejs_build-settings`
- Changed the input schema of `hosting_nodejs_update-build-settings`
- Changed the input schema of `hosting_nodejs_build-settings-from-archive`
- Changed the input schema of `hosting_nodejs_build-settings-from-repository`
- Changed the input schema of `hosting_nodejs_list-environment-variables`
- Changed the input schema of `hosting_nodejs_replace-environment-variables`
- Changed the input schema of `hosting_nodejs_analyse-failed-build`
- Changed the input schema of `hosting_nodejs_build`
- Changed the input schema of `hosting_nodejs_build-logs`
- Changed the input schema of `hosting_nodejs_runtime-logs`
- Changed the input schema of `hosting_nodejs_clear-runtime-logs`
- Changed the input schema of `hosting_nodejs_restart-application`
- Changed the input schema of `hosting_nodejs_list-vulnerabilities`
- Changed the input schema of `hosting_nodejs_patch-vulnerabilities`
- Changed the input schema of `hosting_php_reset-extensions`
- Changed the input schema of `hosting_php_get`
- Changed the input schema of `hosting_php_info`
- Changed the input schema of `hosting_php_update-extensions`
- Changed the input schema of `hosting_php_update-options`
- Changed the input schema of `hosting_pocketbase_backend`
- Changed the input schema of `hosting_pocketbase_create-backend`
- Changed the input schema of `hosting_pocketbase_delete-backend`
- Changed the input schema of `hosting_pocketbase_list-backends`
- Changed the input schema of `hosting_pocketbase_set-superuser`
- Changed the input schema of `hosting_redirects_list-website`
- Changed the input schema of `hosting_redirects_create-website`
- Changed the input schema of `hosting_redirects_delete-website`
- Changed the input schema of `hosting_ssl_install`
- Changed the input schema of `hosting_ssl_status`
- Changed the input schema of `hosting_ssl_toggle-https-redirect`
- Changed the input schema of `hosting_ssl_uninstall`
- Changed the description and input schema of `hosting_websites_list`
- Changed the input schema of `hosting_websites_error-logs`
- Changed the input schema of `hosting_domains_delete-website-subdomain`
- Changed the input schema of `hosting_php_update-version`
- Changed the input schema of `hosting_websites_deploy-static-site-archive`
- Changed the input schema of `wordpress_ai-content_generate-images`
- Changed the input schema of `wordpress_ai-content_generation-result`
- Changed the input schema of `wordpress_ai-tools_show-option-status`
- Changed the input schema of `wordpress_ai-tools_set-option-status`
- Changed the input schema of `wordpress_installations_check-if-are-valid`
- Changed the input schema of `wordpress_installations_detect`
- Changed the input schema of `wordpress_installations_import-website`
- Changed the input schema of `wordpress_installations_install`
- Changed the input schema of `wordpress_installations_list`
- Changed the input schema of `wordpress_installations_list-core-updates`
- Changed the input schema of `wordpress_installations_reset-site-url`
- Changed the input schema of `wordpress_installations_jwt-token`
- Changed the input schema of `wordpress_installations_show-site-url`
- Changed the input schema of `wordpress_installations_show-core-version`
- Changed the input schema of `wordpress_installations_update-core`
- Changed the input schema of `wordpress_litespeed-cache_purge-lite-speed`
- Changed the input schema of `wordpress_litespeed-cache_show-lite-speed-status`
- Changed the input schema of `wordpress_login_create-links`
- Changed the input schema of `wordpress_maintenance_show-status`
- Changed the input schema of `wordpress_maintenance_toggle`
- Changed the input schema of `wordpress_object-cache_show-memcached-status`
- Changed the input schema of `wordpress_plugins_deactivate`
- Changed the description and input schema of `wordpress_plugins_list`
- Changed the input schema of `wordpress_plugins_list-installed`
- Changed the description of `wordpress_plugins_search`
- Changed the description of `wordpress_plugins_list-suggested`
- Changed the input schema of `wordpress_plugins_update`
- Changed the input schema of `wordpress_themes_activate`
- Changed the input schema of `wordpress_themes_install`
- Changed the input schema of `wordpress_themes_list-installed`
- Changed the description of `wordpress_themes_list`
- Changed the input schema of `wordpress_themes_update`
- Changed the input schema of `wordpress_installations_delete`
- Changed the input schema of `wordpress_object-cache_toggle-memcached`
- Changed the input schema of `wordpress_plugins_activate`
- Changed the input schema of `wordpress_plugins_deploy`
- Changed the input schema of `wordpress_plugins_install`
- Changed the input schema of `wordpress_plugins_uninstall`
- Changed the input schema of `wordpress_plugins_update-hostinger`
- Changed the input schema of `wordpress_themes_deploy`
- Changed the input schema of `wordpress_themes_uninstall`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v10.5.1 — 2026-12-11

### Operations

- Changed the description of `hosting_backups_create`
- Changed the description of `hosting_backups_list-requests`
- Changed the description of `hosting_websites_generate-images`
- Changed the description of `hosting_websites_image-generation-result`
- Changed the description of `hosting_malware_list-files`
- Changed the description of `hosting_malware_show-scan-overview`
- Changed the description and input schema of `hosting_websites_create`
- Changed the description of `hosting_orders_list`
- Changed the description of `hosting_websites_create-deprecated`
- Changed the description of `hosting_websites_error-logs`
- Changed the description of `reach_contacts_delete`
- Changed the description of `reach_contacts_list`
- Changed the description of `reach_contacts_update`
- Changed the description of `reach_segments_list`
- Changed the description of `reach_segments_create`
- Changed the description of `reach_segments_list-contacts`
- Changed the description of `reach_segments_get`
- Changed the description of `vps_firewall_sync`
- Changed the description of `vps_public-keys_delete`
- Changed the description of `vps_public-keys_list`
- Changed the description of `vps_public-keys_create`
- Changed the description of `wordpress_ai-content_generate-images`
- Changed the description of `wordpress_ai-content_generation-result`
- Changed the description of `wordpress_ai-tools_show-option-status`
- Changed the description of `wordpress_ai-tools_set-option-status`
- Changed the description of `wordpress_installations_check-if-are-valid`
- Changed the description of `wordpress_installations_detect`
- Changed the description and input schema of `wordpress_installations_install`
- Changed the description of `wordpress_installations_list`
- Changed the description of `wordpress_installations_list-core-updates`
- Changed the description of `wordpress_installations_reset-site-url`
- Changed the description of `wordpress_installations_jwt-token`
- Changed the description of `wordpress_installations_show-site-url`
- Changed the description of `wordpress_installations_show-core-version`
- Changed the description of `wordpress_installations_update-core`
- Changed the description of `wordpress_litespeed-cache_purge-lite-speed`
- Changed the description of `wordpress_litespeed-cache_show-lite-speed-status`
- Changed the description of `wordpress_login_create-links`
- Changed the description of `wordpress_maintenance_show-status`
- Changed the description of `wordpress_maintenance_toggle`
- Changed the description of `wordpress_object-cache_show-memcached-status`
- Changed the description of `wordpress_plugins_deactivate`
- Changed the description of `wordpress_plugins_list`
- Changed the description of `wordpress_plugins_list-installed`
- Changed the description of `wordpress_plugins_update`
- Changed the description of `wordpress_themes_activate`
- Changed the description of `wordpress_themes_install`
- Changed the description of `wordpress_themes_list-installed`
- Changed the description of `wordpress_themes_list`
- Changed the description of `wordpress_themes_update`
- Changed the description of `wordpress_installations_delete`
- Changed the description of `wordpress_object-cache_toggle-memcached`
- Changed the description of `wordpress_plugins_activate`
- Changed the description and input schema of `wordpress_plugins_install`
- Changed the description of `wordpress_plugins_uninstall`
- Changed the description of `wordpress_plugins_update-hostinger`
- Changed the description of `wordpress_themes_uninstall`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Build and packaging: `types.d.ts`

## v10.5.0 — 2026-12-11

### Operations

- Added `dns_records_update-one` — Update one DNS record
- Changed the description of `dns_records_update`
- Changed the description and input schema of `dns_records_delete`
- Changed the description of `dns_records_add`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v10.4.2 — 2026-12-11

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v10.4.1 — 2026-12-11

### Operations

- Changed the description and input schema of `wordpress_installations_check-if-are-valid`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v10.4.0 — 2026-12-11

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/troubleshoot-website/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v10.3.0 — 2026-12-11

### Operations

- Added `hosting_backups_list-snapshots` — List backup snapshots
- Added `hosting_malware_list-files` — List malware files
- Added `hosting_malware_show-scan-overview` — Show malware scan overview
- Added `hosting_websites_error-logs` — Get website error logs
- Added `wordpress_installations_reset-site-url` — Reset WordPress site URL
- Added `wordpress_installations_show-site-url` — Show WordPress site URL

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v10.2.2 — 2026-12-11

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Server instructions: 4 files

## v10.2.1 — 2026-12-11

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v10.2.0 — 2026-12-11

### Operations

- Added `dns_records_add` — Add DNS record

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v10.1.1 — 2026-12-11

### Also in this release

- Dependencies: `package-lock.json`, `package.json`
- Distribution manifests: `server.json`
- Bundled agent skills: `skills/headless/VERSION`
- Server instructions: 4 files

## v10.1.0 — 2026-12-10

### Operations

- Removed `vps_virtual-machines_metrics-deprecated`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v10.0.0 — 2026-12-10

### Operations

- Removed `vps_virtual-machines_purchase`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v9.0.0 — 2026-12-10

### Operations

- Renamed `managed-apps_firewalls_disable` → `managed-apps_firewalls_deactivate-on-virtual-machine`
- Renamed `managed-apps_firewalls_enable` → `managed-apps_firewalls_activate-on-virtual-machine`
- Renamed `managed-apps_virtual-machines_change-application` → `managed-apps_virtual-machines_recreate-with-application`
- Renamed `managed-apps_virtual-machines_reboot` → `managed-apps_virtual-machines_restart-without-shutdown`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.23.0 — 2026-12-10

### Also in this release

- Dependencies: `package-lock.json`, `package.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v8.22.1 — 2026-12-10

### Operations

- Added `horizons_websites_list-backups` — List website backups
- Added `horizons_websites_download` — Get website download
- Added `horizons_websites_start-download` — Start website download

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.22.0 — 2026-12-10

### Also in this release

- Bundled agent skills: 6 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.21.1 — 2026-12-10

No changes to the published artifact.

## v8.21.0 — 2026-12-10

### Operations

- The execute tools no longer run 2 operations that `hosting_get-deployment` replaced: `hosting_git_list-auto-deployments`, `hosting_git_auto-deployment-logs`
- Changed the description of `hosting_deploy`
- Changed the description and input schema of `hosting_get-deployment`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`
- Server instructions: `src/core/instructions.js`, `src/core/instructions.ts`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v8.20.2 — 2026-12-10

### Operations

- Changed the annotations of `hosting_cache_clear`
- Changed the annotations of `agency-hosting_cache_clear-website`
- Changed the annotations of `hosting_cache_clear-website`
- Changed the annotations of `hosting_cdn_purge-cache`
- Changed the annotations of `wordpress_litespeed-cache_purge-lite-speed`

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v8.20.1 — 2026-12-10

No changes to the published artifact.

## v8.20.0 — 2026-12-10

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`, `skills/migrate-to-hosting/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.19.0 — 2026-12-10

### Operations

- Added `managed-apps_firewalls_rename` — Rename firewall
- Added `managed-apps_firewalls_remove` — Remove firewall
- Added `managed-apps_firewalls_disable` — Disable firewall
- Added `managed-apps_firewalls_enable` — Enable firewall
- Added `managed-apps_firewalls_list` — List firewalls
- Added `managed-apps_firewalls_create` — Create firewall
- Added `managed-apps_firewalls_edit-rule` — Edit firewall rule
- Added `managed-apps_firewalls_remove-rule` — Remove firewall rule
- Added `managed-apps_firewalls_add-rule` — Add firewall rule
- Added `managed-apps_firewalls_sync` — Sync firewalls

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.18.3 — 2026-12-10

### Operations

- Changed the description of `managed-apps_applications_settings`
- Changed the description of `managed-apps_applications_deploy`
- Changed the description and input schema of `managed-apps_applications_save-settings`
- Changed the input schema of `managed-apps_virtual-machines_change-application`
- Changed the input schema of `managed-apps_virtual-machines_setup`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.18.2 — 2026-12-10

### Operations

- Changed the description of `hosting_websites_delete`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.18.1 — 2026-12-10

### Operations

- Changed the input schema of `hosting_cron-jobs_create`
- Changed the input schema of `hosting_databases_create`
- Changed the input schema of `hosting_redirects_create-website`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.18.0 — 2026-12-10

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`
- Server instructions: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.17.0 — 2026-12-10

### Operations

- Added `managed-apps_snapshots_virtual-machine` — Get virtual machine snapshot
- Added `managed-apps_snapshots_take-virtual-machine` — Take virtual machine snapshot
- Added `managed-apps_snapshots_delete-virtual-machine` — Delete virtual machine snapshot
- Added `managed-apps_snapshots_restore-virtual-machine` — Restore virtual machine snapshot

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.16.2 — 2026-12-10

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.16.1 — 2026-12-10

### Operations

- Updated the input schema of 213 tools (of 527)

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v8.16.0 — 2026-12-10

### Operations

- Added `managed-apps_ssh-keys_list-on-virtual-machine` — List SSH keys on virtual machine
- Added `managed-apps_ssh-keys_add-to-virtual-machine` — Add SSH keys to virtual machine
- Added `managed-apps_ssh-keys_remove-from-virtual-machine` — Remove SSH keys from virtual machine

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.15.1 — 2026-12-10

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`

## v8.15.1 — 2026-12-09

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Bundled agent skills: `skills/headless/VERSION`

## v8.15.0 — 2026-12-09

### Operations

- Added `hosting_git_list-auto-deployments` — List Git auto-deployments
- Added `hosting_git_auto-deployment-logs` — Get Git auto-deployment logs
- Changed the description of `hosting_git_update-auto-deployment-settings`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.14.2 — 2026-12-09

### Operations

- Changed the description of `hosting_websites_delete`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.14.1 — 2026-12-09

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v8.14.0 — 2026-12-09

### Operations

- Added `managed-apps_virtual-machines_reboot` — Reboot virtual machine
- Added `managed-apps_virtual-machines_set-root-password` — Set virtual machine root password
- Added `managed-apps_virtual-machines_power-on` — Power on virtual machine

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.13.0 — 2026-12-09

### Operations

- Added `ai-router_budget_get` — Get AI Router account budget
- Added `ai-router_budget_set` — Set AI Router account budget
- Added `ai-router_models_list` — Get AI Router models
- Added `ai-router_usage_api-key` — Get AI Router API key usage
- Added `ai-router_usage_get` — Get AI Router account usage

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.12.0 — 2026-12-09

### Operations

- Added `ai-router_api-keys_reveal` — Reveal AI Router API key
- Added `ai-router_api-keys_rotate` — Rotate AI Router API key

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.11.0 — 2026-12-09

### Also in this release

- Bundled agent skills: `skills/connect/SKILL.md`, `skills/headless/VERSION`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.10.0 — 2026-12-09

### Operations

- Added `ai-router_api-keys_delete` — Delete AI Router API key
- Added `ai-router_api-keys_set-limits` — Set AI Router API key limits
- Added `ai-router_api-keys_list` — Get AI Router API keys
- Added `ai-router_api-keys_create` — Create AI Router API key

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`
- Server entry points: `src/servers/ai-router.js`, `src/servers/ai-router.ts`

## v8.9.0 — 2026-12-09

### Operations

- Added `managed-apps_applications_deploy` — Deploy application
- Added `managed-apps_applications_run-action` — Run application action
- Changed the description and input schema of `reach_forms_list`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.8.0 — 2026-12-09

### Operations

- Added `managed-apps_virtual-machines_change-application` — Change virtual machine application
- Added `managed-apps_virtual-machines_setup` — Setup virtual machine

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.7.1 — 2026-12-09

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`, `skills/migrate-to-hosting/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.7.0 — 2026-12-09

### Operations

- Added `managed-apps_applications_containers` — Get application containers
- Added `managed-apps_applications_logs` — Get application logs

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.6.0 — 2026-12-09

No changes to the published artifact.

## v8.5.0 — 2026-12-09

### Operations

- Added `managed-apps_applications_delete` — Delete application
- Added `managed-apps_applications_save-settings` — Save application settings
- Added `managed-apps_applications_update` — Update application

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`, `skills/migrate-to-hosting/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v8.4.0 — 2026-12-09

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/maintain-wordpress/SKILL.md`, `skills/troubleshoot-website/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v8.3.3 — 2026-12-09

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v8.3.2 — 2026-12-09

### Operations

- Changed the description of `vps_docker_create`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.3.1 — 2026-12-09

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v8.3.0 — 2026-12-09

### Operations

- Added `hosting_backups_create` — Create account backup
- Added `hosting_backups_list-requests` — List account backup requests
- Added `hosting_backups_list-restores` — List account backup restores

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.2.1 — 2026-12-09

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v8.2.0 — 2026-12-09

### Operations

- Changed the description and endpoint path of `wordpress_plugins_install`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.1.2 — 2026-12-09

### Operations

- Changed the input schema of `hosting_deploy`

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`, `skills/troubleshoot-website/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v8.1.1 — 2026-12-09

### Operations

- Changed the description of `hosting_domains_delete-website-subdomain`
- Changed the description of `hosting_php_update-version`
- Changed the description of `hosting_websites_deploy-static-site-archive`
- Changed the description of `wordpress_installations_update-core`
- Changed the description of `wordpress_maintenance_toggle`
- Changed the description of `wordpress_installations_delete`
- Changed the description of `wordpress_object-cache_toggle-memcached`
- Changed the description of `wordpress_plugins_activate`
- Changed the description of `wordpress_plugins_deploy`
- Changed the description of `wordpress_plugins_uninstall`
- Changed the description of `wordpress_plugins_update-hostinger`
- Changed the description of `wordpress_themes_deploy`
- Changed the description of `wordpress_themes_uninstall`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.1.0 — 2026-12-08

### Operations

- Added `managed-apps_applications_restart` — Restart application
- Added `managed-apps_applications_start` — Start application
- Added `managed-apps_applications_stop` — Stop application

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v8.0.0 — 2026-12-08

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: 18 files
- Request handling and authentication: 4 files
- Server instructions: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v7.13.1 — 2026-12-08

### Operations

- Changed the input schema of `hosting_nodejs_start-build`
- Changed the input schema of `hosting_nodejs_update-build-settings`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.13.0 — 2026-12-08

### Also in this release

- Documentation: `README.md`
- Distribution manifests: `gemini-extension.json`
- Bundled agent skills: `skills/headless/VERSION`

## v7.12.0 — 2026-12-08

### Operations

- Added `managed-apps_actions_get` — Get action
- Added `managed-apps_actions_list` — List actions
- Added `managed-apps_catalog_get` — Get catalog app
- Added `managed-apps_catalog_list` — List catalog apps

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.11.0 — 2026-12-08

### Operations

- Added `hosting_service-notices_list` — List service notices

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.10.0 — 2026-12-08

### Operations

- Added `horizons_websites_clone` — Clone website
- Added `horizons_websites_list` — Get website list
- Added `horizons_websites_create` — Create website
- Added `horizons_websites_edit` — Edit website
- Added `horizons_websites_publish` — Publish website
- Added `horizons_websites_get` — Get website
- Added `horizons_websites_build-task` — Get website build task

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`
- Server entry points: `src/servers/horizons.js`, `src/servers/horizons.ts`

## v7.9.0 — 2026-12-08

### Operations

- Added `managed-apps_applications_list` — List applications
- Added `managed-apps_applications_settings` — Get application settings
- Added `managed-apps_virtual-machines_metrics` — Get virtual machine metrics

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.8.1 — 2026-12-08

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v7.8.0 — 2026-12-08

### Operations

- Added `managed-apps_data-centers_list` — List data centers
- Added `managed-apps_virtual-machines_get` — Get virtual machine
- Added `managed-apps_virtual-machines_list` — List virtual machines

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`
- Server entry points: `src/servers/managed-apps.js`, `src/servers/managed-apps.ts`

## v7.7.1 — 2026-12-08

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v7.7.0 — 2026-12-08

### Operations

- Changed the description of `hosting_deploy`
- Changed the description of `hosting_php_update`
- Changed the description of `hosting_websites_remove-domain`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Server instructions: 4 files
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.6.1 — 2026-12-08

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v7.6.0 — 2026-12-08

### Operations

- Changed the description and endpoint path of `hosting_domains_delete-website-subdomain`
- Changed the description and endpoint path of `hosting_php_update-version`
- Changed the description and endpoint path of `hosting_websites_deploy-static-site-archive`
- Changed the description and endpoint path of `wordpress_installations_delete`
- Changed the description and endpoint path of `wordpress_object-cache_toggle-memcached`
- Changed the description and endpoint path of `wordpress_plugins_activate`
- Changed the description and endpoint path of `wordpress_plugins_deploy`
- Changed the description and endpoint path of `wordpress_plugins_uninstall`
- Changed the description and endpoint path of `wordpress_plugins_update-hostinger`
- Changed the description and endpoint path of `wordpress_themes_deploy`
- Changed the description and endpoint path of `wordpress_themes_uninstall`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.5.0 — 2026-12-07

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Server instructions: 4 files

## v7.4.0 — 2026-12-07

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Documentation: `README.md`
- Distribution manifests: `gemini-extension.json`
- Bundled agent skills: `skills/headless/VERSION`

## v7.3.0 — 2026-12-07

### Operations

- Added `feedback_agent_submit` — Submit agent feedback

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`
- Server entry points: `src/servers/feedback.js`, `src/servers/feedback.ts`

## v7.2.1 — 2026-12-07

### Also in this release

- Dependencies: `package.json`
- Distribution manifests: `server.json`
- Bundled agent skills: `skills/headless/VERSION`

## v7.2.0 — 2026-12-07

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v7.1.1 — 2026-12-07

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v7.1.0 — 2026-12-07

### Operations

- Added `billing_promotions_claim` — Claim promotion
- Added `billing_promotions_claimable` — Get claimable promotion list

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v7.0.0 — 2026-12-07

### Operations

- Added `hosting_jobs_status` — Get job status
- Changed the description of `wordpress_installations_update-core`
- Changed the description of `wordpress_maintenance_toggle`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.12.0 — 2026-12-07

### Operations

- Added `reach_profiles_create` — Create profile
- Added `reach_profiles_rename` — Rename profile
- Changed the description of `reach_profiles_list`
- Changed the description of `reach_profiles_connect-sending-domain`
- Changed the description of `reach_integrations_connect-ecommerce-store`
- Changed the description of `reach_integrations_connect-ai-website-builder-site`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.11.0 — 2026-12-04

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.10.0 — 2026-12-04

### Operations

- Added `vps_virtual-machines_metrics` — Get metrics
- Changed the description of `vps_virtual-machines_metrics-deprecated`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.9.3 — 2026-12-04

### Operations

- Renamed `vps_virtual-machines_metrics` → `vps_virtual-machines_metrics-deprecated`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Build and packaging: `types.d.ts`

## v6.9.2 — 2026-12-04

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v6.9.1 — 2026-12-03

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: 6 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.9.0 — 2026-12-02

### Also in this release

- Bundled agent skills: 8 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.8.4 — 2026-12-02

### Also in this release

- Bundled agent skills: `skills/connect/SKILL.md`, `skills/headless/VERSION`, `skills/headless/connect/SKILL.md`
- OAuth sign-in flow: `src/core/oauth.js`, `src/core/oauth.ts`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.8.3 — 2026-12-02

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v6.8.2 — 2026-12-02

### Operations

- Hid 4 operations from search (they still run through `execute`): `vps_firewall_sync`, `vps_public-keys_delete`, `vps_public-keys_list`, `vps_public-keys_create`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: 6 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.8.1 — 2026-12-01

### Operations

- Changed the input schema and bodyParameters of `hosting_nodejs_start-build`
- Changed the input schema and bodyParameters of `hosting_nodejs_update-build-settings`

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.8.0 — 2026-12-01

### Operations

- Changed the input schema of `hosting_deploy`

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v6.7.0 — 2026-12-01

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/connect/SKILL.md`, `skills/connect/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.7.0 — 2026-12-01

### Operations

- Added `hosting_websites_generate-images` — Generate website images
- Added `hosting_websites_image-generation-result` — Get website image generation result

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.6.0 — 2026-11-30

### Operations

- Changed the description of `hosting_websites_list-setups`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.5.0 — 2026-11-30

### Operations

- Added `domains_folders_delete` — Delete domain folder
- Added `domains_folders_update` — Update domain folder
- Added `domains_folders_add-to` — Add domains to folder
- Added `domains_folders_remove-from` — Remove domains from folder
- Added `domains_folders_list` — Get domain folder list
- Added `domains_folders_create` — Create domain folder
- Changed the description of `domains_portfolio_list`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.4.0 — 2026-11-30

### Operations

- Changed the description and input schema of `wordpress_ai-content_generation-result`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v6.3.1 — 2026-11-30

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v6.3.0 — 2026-11-27

### Also in this release

- Bundled agent skills: 7 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.2.0 — 2026-11-27

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: 11 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v6.1.0 — 2026-11-26

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v6.0.0 — 2026-11-26

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v5.0.2 — 2026-11-26

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v5.0.1 — 2026-11-26

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v5.0.0 — 2026-11-26

### Operations

- Removed `horizons_websites_clone`
- Removed `horizons_websites_list`
- Removed `horizons_websites_create`
- Removed `horizons_websites_edit`
- Removed `horizons_websites_publish`
- Removed `horizons_websites_get`
- Removed `horizons_websites_build-task`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Server entry points: `src/servers/horizons.js`, `src/servers/horizons.ts`
- Build and packaging: `types.d.ts`

## v4.23.1 — 2026-11-25

### Operations

- Changed the input schema of `dns_propagation_check-record`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.23.0 — 2026-11-25

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`, `skills/make-website-agent-ready/SKILL.md`, `skills/make-website-agent-ready/references/checks.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.22.1 — 2026-11-25

### Operations

- Changed the description of `domains_move_start-outgoing`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.22.0 — 2026-11-25

### Operations

- Removed `gpu_catalog_pool-groups`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.21.0 — 2026-11-25

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.20.1 — 2026-11-24

### Also in this release

- Bundled agent skills: 11 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.20.0 — 2026-11-23

### Operations

- Changed the input schema and bodyParameters of `vps_virtual-machines_recreate`
- Changed the input schema and bodyParameters of `vps_virtual-machines_setup`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.19.0 — 2026-11-23

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.18.0 — 2026-11-23

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.17.0 — 2026-11-23

### Operations

- Added `horizons_websites_build-task` — Get website build task
- Changed the description of `horizons_websites_create`
- Changed the description of `horizons_websites_edit`
- Changed the description of `horizons_websites_publish`
- Changed the description of `horizons_websites_get`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.16.0 — 2026-11-23

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: 12 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.15.2 — 2026-11-23

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/connect/bootstrap.mjs`, `skills/headless/run-log.mjs`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.15.1 — 2026-11-23

### Operations

- Added `ecommerce_webhooks_get` — Get an ecommerce webhook
- Added `ecommerce_webhooks_delete` — Delete an ecommerce webhook
- Added `ecommerce_webhooks_list` — List ecommerce webhooks

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.15.0 — 2026-11-20

### Also in this release

- Bundled agent skills: 5 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.14.2 — 2026-11-20

### Operations

- Removed `vps_public-keys_attach`
- Removed `vps_virtual-machines_attached-public-keys`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.14.1 — 2026-11-20

### Operations

- Changed the description of `horizons_websites_clone`
- Changed the description of `horizons_websites_list`
- Changed the description of `horizons_websites_create`
- Changed the description of `horizons_websites_edit`
- Changed the description of `horizons_websites_publish`
- Changed the description of `horizons_websites_get`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.14.0 — 2026-11-20

### Also in this release

- Bundled agent skills: 18 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.13.0 — 2026-11-19

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.12.1 — 2026-11-19

### Also in this release

- Bundled agent skills: 6 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.12.0 — 2026-11-19

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.11.0 — 2026-11-19

### Operations

- Changed the input schema of `hosting_websites_trigger-event`

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/steps/09-done/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.10.2 — 2026-11-19

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.10.1 — 2026-11-19

### Operations

- Added `dns_propagation_check-record` — Check DNS record propagation

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.10.0 — 2026-11-18

### Also in this release

- Bundled agent skills: 6 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.9.0 — 2026-11-18

### Operations

- Changed the description and input schema of `hosting_nodejs_start-build`

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`, `skills/headless/steps/08-deploy/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v4.8.0 — 2026-11-18

No changes to the published artifact.

## v4.7.0 — 2026-11-18

### Operations

- Changed the input schema of `hosting_deploy`

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`, `skills/headless/steps/08-deploy/SKILL.md`
- Server instructions: `src/core/instructions.js`, `src/core/instructions.ts`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v4.6.0 — 2026-11-18

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.5.2 — 2026-11-17

### Also in this release

- Bundled agent skills: 7 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.5.1 — 2026-11-17

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v4.5.0 — 2026-11-17

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: 5 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.4.0 — 2026-11-17

### Also in this release

- Bundled agent skills: 25 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.3.0 — 2026-11-16

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.2.1 — 2026-11-16

### Also in this release

- Bundled agent skills: 5 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.2.0 — 2026-11-16

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.1.0 — 2026-11-16

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v4.0.6 — 2026-11-16

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v4.0.5 — 2026-11-16

### Also in this release

- Bundled agent skills: 20 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.0.4 — 2026-11-16

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/steps/05-design/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v4.0.3 — 2026-11-16

### Operations

- Changed the input schema of `vps_virtual-machines_set-panel-password`
- Changed the input schema of `vps_virtual-machines_recreate`
- Changed the input schema of `vps_virtual-machines_set-root-password`
- Changed the input schema of `vps_virtual-machines_setup`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.0.2 — 2026-11-16

### Operations

- Updated the bodyParameters of 160 tools (of 465)

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v4.0.1 — 2026-11-13

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Bundled agent skills: `skills/headless/VERSION`

## v4.0.0 — 2026-11-13

### Operations

- Changed the description and input schema of `gpu_catalog_pool-groups`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.42.1 — 2026-11-13

### Operations

- Added `reach_campaigns_update` — Update campaign
- Added `reach_campaigns_send` — Send campaign

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.42.0 — 2026-11-13

### Operations

- Added `gpu_exposed-services_delete` — Delete exposed service
- Added `gpu_exposed-services_list` — Get exposed services
- Added `gpu_exposed-services_create` — Create exposed service

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.41.0 — 2026-11-13

### Operations

- Added `gpu_instances_get` — Get instance details
- Added `gpu_instances_delete` — Delete instance
- Added `gpu_instances_list` — Get instances
- Added `gpu_instances_create` — Create instance
- Added `gpu_instances_metrics` — Get instance metrics

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.40.1 — 2026-11-13

### Operations

- Changed the description of `hosting_pocketbase_backend`
- Changed the description of `hosting_pocketbase_list-backends`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.40.0 — 2026-11-12

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/steps/06-frontend/SKILL.md`, `skills/headless/steps/07-validate/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.39.2 — 2026-11-12

### Operations

- Changed the description of `mail_api-tokens_create`
- Changed the description of `mail_api-tokens_revoke`
- Changed the description of `mail_api-tokens_list`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.39.1 — 2026-11-12

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Server instructions: 4 files

## v3.39.0 — 2026-11-12

### Operations

- Added `hosting_pocketbase_backend` — Get PocketBase backend
- Added `hosting_pocketbase_create-backend` — Create PocketBase backend
- Added `hosting_pocketbase_delete-backend` — Delete PocketBase backend
- Added `hosting_pocketbase_list-backends` — List account PocketBase backends
- Added `hosting_pocketbase_set-superuser` — Set PocketBase superuser
- Changed the description and input schema of `hosting_websites_create`
- Changed the description and input schema of `wordpress_installations_install`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.38.4 — 2026-11-12

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`

## v3.38.3 — 2026-11-11

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/steps/08-deploy/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.38.2 — 2026-11-11

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Bundled agent skills: `skills/headless/VERSION`
- OAuth sign-in flow: `src/core/oauth.js`, `src/core/oauth.ts`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.38.1 — 2026-11-11

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/steps/04-content-model/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.38.0 — 2026-11-11

### Operations

- Removed `hosting_import-wordpress-website`
- Removed `hosting_deploy-wordpress-plugin`
- Removed `hosting_deploy-wordpress-theme`
- Removed `hosting_deploy-js-application`
- Removed `hosting_deploy-static-website`
- Removed `hosting_list-js-deployments`
- Removed `hosting_show-js-deployment-logs`
- `execute` no longer runs 2 operations that `hosting_cache_clear` replaced: `hosting_cache_clear-website`, `hosting_cdn_purge-cache`
- `execute` no longer runs 3 operations that `hosting_websites_get-settings` replaced: `hosting_cache_status`, `hosting_cdn_status`, `hosting_ssl_status`
- `execute` no longer runs 5 operations that `hosting_websites_update-settings` replaced: `hosting_cache_toggle-cacheless`, `hosting_cache_toggle-website`, `hosting_cdn_disable`, `hosting_cdn_enable`, `hosting_ssl_toggle-https-redirect`
- `execute` no longer runs 6 operations that `hosting_get-deployment` replaced: `hosting_git_auto-deployment-settings`, `hosting_nodejs_list-builds`, `hosting_nodejs_build-settings`, `hosting_nodejs_analyse-failed-build`, `hosting_nodejs_build`, `hosting_nodejs_build-logs`
- `execute` no longer runs 8 operations that `hosting_deploy` replaced: `hosting_nodejs_start-build`, `hosting_nodejs_update-build-settings`, `hosting_nodejs_build-settings-from-archive`, `hosting_nodejs_build-settings-from-repository`, `hosting_websites_deploy-static-site-archive`, `wordpress_installations_import-website`, `wordpress_plugins_deploy`, `wordpress_themes_deploy`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`
- Request handling and authentication: 4 files
- Server instructions: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v3.37.1 — 2026-11-10

### Operations

- Changed the description and input schema of `domains_whois_create`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.37.0 — 2026-11-10

### Operations

- Changed the description of `domains_portfolio_get`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.36.0 — 2026-11-10

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v3.35.4 — 2026-11-10

### Operations

- Changed the description of `domains_whois_pending-irtp-verification`
- Changed the description of `vps_snapshots_get`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.35.3 — 2026-11-10

No changes to the published artifact.

## v3.35.2 — 2026-11-10

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.35.1 — 2026-11-10

### Operations

- Changed the description of `domains_forwarding_update`
- Changed the description of `domains_forwarding_create`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.35.0 — 2026-11-10

### Operations

- Changed the description of `domains_portfolio_get`
- Changed the description of `domains_portfolio_list`
- Changed the description of `domains_portfolio_complete-setup`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.34.1 — 2026-11-10

### Operations

- Changed the description of `domains_move_start-outgoing`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.34.0 — 2026-11-10

### Operations

- Changed the description of `domains_availability_check`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.33.0 — 2026-11-10

### Operations

- Changed the description of `domains_portfolio_renewal-information`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.32.1 — 2026-11-09

### Operations

- Changed the description of `domains_forwarding_get`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.32.0 — 2026-11-09

### Operations

- Changed the description and input schema of `domains_transfer_claim-free`
- Changed the description and input schema of `domains_transfer_start`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.31.4 — 2026-11-09

### Operations

- Changed the description of `domains_portfolio_claim-free`
- Changed the description of `domains_portfolio_list`
- Changed the description of `domains_transfer_claim-free`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.31.3 — 2026-11-09

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`

## v3.31.2 — 2026-11-09

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.31.1 — 2026-11-06

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.31.0 — 2026-11-06

### Operations

- Changed the description of `horizons_websites_get`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.30.2 — 2026-11-06

### Also in this release

- Documentation: `README.md`
- Distribution manifests: `gemini-extension.json`
- Bundled agent skills: 18 files
- OAuth sign-in flow: `src/core/oauth.js`, `src/core/oauth.ts`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.30.1 — 2026-11-05

### Also in this release

- Bundled agent skills: 10 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.30.0 — 2026-11-05

### Operations

- Added `hosting_php_update` — Update website PHP version, extensions and options
- Hid 4 operations from search (they still run through `execute`): `hosting_php_reset-extensions`, `hosting_php_update-extensions`, `hosting_php_update-options`, `hosting_php_update-version`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/VERSION`, `skills/maintain-wordpress/SKILL.md`, `skills/troubleshoot-website/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v3.29.0 — 2026-11-05

### Also in this release

- Bundled agent skills: 12 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.28.6 — 2026-11-05

### Also in this release

- Bundled agent skills: 10 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.28.5 — 2026-11-04

### Also in this release

- Distribution manifests: `server.json`
- Bundled agent skills: `skills/headless/VERSION`
- Other files: `logo.svg`

## v3.28.4 — 2026-11-04

### Also in this release

- Build and packaging: `Dockerfile`
- Bundled agent skills: `skills/headless/VERSION`

## v3.28.3 — 2026-11-04

### Also in this release

- Bundled agent skills: 10 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.28.2 — 2026-11-04

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`, `skills/headless/steps/08-deploy/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.28.1 — 2026-11-04

### Also in this release

- Bundled agent skills: 11 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.28.0 — 2026-11-04

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: 14 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.27.4 — 2026-11-03

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v3.27.3 — 2026-11-03

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.27.2 — 2026-11-03

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`

## v3.27.1 — 2026-11-03

### Also in this release

- Bundled agent skills: `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.27.0 — 2026-11-03

### Operations

- Added `gpu_catalog_pool-groups` — Get pool groups
- Added `gpu_catalog_pool-instance-types` — Get pool instance types
- Added `gpu_catalog_pool-os-templates` — Get pool OS templates
- Added `gpu_catalog_pool` — Get pool list

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`
- Server entry points: `src/servers/gpu.js`, `src/servers/gpu.ts`

## v3.26.0 — 2026-11-03

### Also in this release

- Bundled agent skills: 5 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.25.1 — 2026-11-03

### Operations

- Changed the description and input schema of `hosting_websites_create`
- Changed the description and input schema of `wordpress_installations_install`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.25.0 — 2026-11-03

### Operations

- Added `hosting_websites_list-domains` — List website parked (alias) domains and subdomains
- Added `hosting_websites_add-domain` — Add a parked (alias) domain or subdomain to a website
- Added `hosting_websites_remove-domain` — Remove a parked (alias) domain or subdomain from a website
- Added `hosting_websites_create-deprecated` — Create website
- Hid 8 operations from search (they still run through `execute`): `hosting_websites_start-setup`, `hosting_domains_generate-free-subdomain`, `hosting_domains_list-website-parked`, `hosting_domains_create-website-parked`, `hosting_domains_delete-website-parked`, `hosting_domains_list-website-subdomains`, `hosting_domains_create-website-subdomain`, `hosting_domains_delete-website-subdomain`
- Changed the title, annotations, description, HTTP method, endpoint path, input schema and auth requirements of `hosting_websites_start-setup`
- Changed the title, annotations, description, endpoint path and input schema of `hosting_websites_create`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: 9 files
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v3.24.3 — 2026-11-03

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/VERSION`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.24.2 — 2026-11-03

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: 13 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.24.1 — 2026-10-30

### Also in this release

- Bundled agent skills: `skills/connect-domain/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.24.0 — 2026-10-30

### Also in this release

- Bundled agent skills: `skills/headless/steps/09-done/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.23.2 — 2026-10-30

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.23.1 — 2026-10-30

### Also in this release

- Bundled agent skills: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.23.0 — 2026-10-30

### Also in this release

- Bundled agent skills: `skills/headless/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.22.4 — 2026-10-30

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/steps/02-refine/SKILL.md`, `skills/headless/steps/03-provision/wordpress/SKILL.md`, `skills/headless/steps/05-design/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.22.3 — 2026-10-29

No changes to the published artifact.

## v3.22.2 — 2026-10-29

### Operations

- Changed the description of `hosting_headless_submit-build-report`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.22.1 — 2026-10-29

### Also in this release

- OAuth sign-in flow: `src/core/oauth.js`, `src/core/oauth.ts`

## v3.22.0 — 2026-10-29

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.21.2 — 2026-10-28

### Operations

- Changed the input schema of `agency-hosting_deploy-node-static-website`
- Changed the input schema of `agency-hosting_deploy-php-application`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.21.1 — 2026-10-28

### Also in this release

- Other files: `.env.example`, `.gitignore`
- Documentation: `README.md`
- Build and packaging: `build.js`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.21.0 — 2026-10-28

### Also in this release

- Bundled agent skills: `skills/headless/steps/08-deploy/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.20.4 — 2026-10-28

### Also in this release

- OAuth sign-in flow: `src/core/oauth.js`, `src/core/oauth.ts`

## v3.20.3 — 2026-10-28

### Operations

- Changed the input schema of `hosting_deploy`
- Changed the input schema of `hosting_deploy-wordpress-plugin`
- Changed the input schema of `hosting_deploy-wordpress-theme`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.20.2 — 2026-10-28

### Also in this release

- OAuth sign-in flow: `src/core/oauth.js`, `src/core/oauth.ts`

## v3.20.1 — 2026-10-28

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.20.0 — 2026-10-28

### Operations

- Added `changelog_list-entries` — List changelog and roadmap entries (what's new, what's coming)

### Also in this release

- Documentation: `README.md`
- Server instructions: 4 files
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.19.2 — 2026-10-28

### Also in this release

- Bundled agent skills: `skills/headless/steps/09-done/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.19.1 — 2026-10-28

### Also in this release

- Bundled agent skills: `skills/headless/SKILL.md`, `skills/headless/connect/SKILL.md`, `skills/headless/run-log.mjs`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.19.0 — 2026-10-28

No changes to the published artifact.

## v3.18.0 — 2026-10-28

### Operations

- Added `hosting_websites_get-settings` — Get website SSL, CDN and cache settings
- Added `hosting_websites_update-settings` — Update website HTTPS redirect, CDN and cache settings
- Added `hosting_cache_clear` — Clear website cache
- Added `reach_integrations_connect-ecommerce-store` — Connect Ecommerce store
- Hid 10 operations from search (they still run through `execute`): `hosting_cache_clear-website`, `hosting_cache_status`, `hosting_cache_toggle-cacheless`, `hosting_cache_toggle-website`, `hosting_cdn_disable`, `hosting_cdn_enable`, `hosting_cdn_purge-cache`, `hosting_cdn_status`, `hosting_ssl_status`, `hosting_ssl_toggle-https-redirect`
- Changed the description of `reach_integrations_disconnect-ecommerce-store`
- Changed the description of `reach_integrations_list-ecommerce-stores`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: 4 files
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v3.17.4 — 2026-10-28

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.17.3 — 2026-10-28

### Also in this release

- Bundled agent skills: `skills/headless/steps/05-design/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.17.2 — 2026-10-27

### Also in this release

- Bundled agent skills: `skills/headless/steps/01-check-state/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.17.1 — 2026-10-27

No changes to the published artifact.

## v3.17.0 — 2026-10-27

### Also in this release

- Bundled agent skills: `skills/headless/steps/05-design/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.16.0 — 2026-10-27

### Also in this release

- Bundled agent skills: `skills/headless/steps/02-refine/SKILL.md`, `skills/headless/steps/05-design/SKILL.md`, `skills/headless/steps/06-frontend/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.15.2 — 2026-10-27

### Also in this release

- Bundled agent skills: `skills/headless/steps/04-content-model/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.15.1 — 2026-10-27

### Also in this release

- Request handling and authentication: `src/core/catalog.js`, `src/core/catalog.ts`

## v3.15.0 — 2026-10-27

### Operations

- Added `hosting_websites_trigger-event` — Trigger website event

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/headless/steps/01-check-state/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v3.14.1 — 2026-10-27

### Operations

- Added `hosting_cache_status` — Get cache status
- Changed the description of `hosting_cache_toggle-cacheless`
- Changed the description of `hosting_cache_toggle-website`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.14.0 — 2026-10-27

### Also in this release

- Bundled agent skills: `skills/headless/steps/02-refine/SKILL.md`, `skills/headless/steps/03-provision/webapp/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.13.0 — 2026-10-27

### Also in this release

- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`, `skills/headless/steps/08-deploy/SKILL.md`
- Server instructions: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.12.2 — 2026-10-27

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v3.12.1 — 2026-10-27

### Operations

- Changed the description of `domains_portfolio_complete-setup`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.12.0 — 2026-10-27

### Operations

- Added `reach_integrations_disconnect-ecommerce-store` — Disconnect Ecommerce store
- Added `reach_integrations_list-ecommerce-stores` — List Ecommerce stores
- Added `reach_templates_email` — Get email template
- Added `reach_integrations_list-connected-websites` — List connected websites
- Added `reach_integrations_connect-ai-website-builder-site` — Connect AI Website Builder site
- Added `reach_integrations_disconnect-ai-website-builder-site` — Disconnect AI Website Builder site
- Added `reach_integrations_disconnect-wordpress-site` — Disconnect WordPress site
- Changed the description of `reach_campaigns_get`
- Changed the description of `reach_templates_list-email`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.11.1 — 2026-10-27

### Operations

- Hid 1 operation from search (it still runs through `execute`): `hosting_nodejs_build-settings-from-repository`
- Changed the description and input schema of `hosting_deploy`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: `skills/deploy-to-hosting/SKILL.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Build and packaging: `types.d.ts`

## v3.11.0 — 2026-10-27

### Also in this release

- Bundled agent skills: 7 files
- Request handling and authentication: `src/core/catalog.js`, `src/core/catalog.ts`
- Server instructions: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.10.4 — 2026-10-27

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/steps/05-design/SKILL.md`, `skills/headless/steps/05-design/logo-kit.mjs`, `skills/headless/steps/06-frontend/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.10.3 — 2026-10-26

No changes to the published artifact.

## v3.10.2 — 2026-10-26

### Also in this release

- Bundled agent skills: 5 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.10.1 — 2026-10-26

### Also in this release

- Bundled agent skills: `skills/headless/steps/06-frontend/SKILL.md`, `skills/headless/steps/08-deploy/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.10.0 — 2026-10-26

### Also in this release

- Bundled agent skills: `skills/headless/SKILL.md`, `skills/headless/steps/01-check-state/SKILL.md`, `skills/headless/steps/09-done/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.9.0 — 2026-10-26

### Operations

- Changed the input schema of `reach_contacts_create`
- Changed the description and input schema of `reach_contacts_create-in-bulk`
- Changed the input schema of `reach_contacts_create-bulk`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.8.1 — 2026-10-23

### Also in this release

- Bundled agent skills: 5 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.8.0 — 2026-10-23

### Also in this release

- Dependencies: `package-lock.json`
- Bundled agent skills: `skills/headless/steps/02-refine/SKILL.md`, `skills/headless/steps/05-design/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.7.1 — 2026-10-22

### Also in this release

- Dependencies: `package-lock.json`

## v3.7.0 — 2026-10-22

### Operations

- Added `hosting_nodejs_build-settings-from-repository` — Get Node.js build settings from repository

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.6.1 — 2026-10-22

### Also in this release

- Bundled agent skills: `skills/headless/steps/03-provision/ecommerce/SKILL.md`, `skills/headless/steps/03-provision/webapp/SKILL.md`, `skills/headless/steps/03-provision/wordpress/SKILL.md`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.6.0 — 2026-10-21

### Operations

- Changed the description and input schema of `hosting_deploy`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.5.0 — 2026-10-21

### Also in this release

- Bundled agent skills: 8 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.4.2 — 2026-10-21

No changes to the published artifact.

## v3.4.1 — 2026-10-21

### Operations

- Added `reach_forms_update` — Update form
- Added `reach_forms_duplicate` — Duplicate form
- Added `reach_forms_create` — Create form
- Added `reach_forms_add-submitter-tags` — Add form submitter tags
- Added `reach_forms_remove-submitter-tag` — Remove form submitter tag
- Added `reach_forms_update-template` — Update form template
- Changed the input schema of `reach_forms_list`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.4.0 — 2026-10-20

### Operations

- Changed the description and input schema of `hosting_deploy`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.3.1 — 2026-10-19

### Also in this release

- Bundled agent skills: 15 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.3.0 — 2026-10-19

### Also in this release

- Bundled agent skills: 33 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v3.2.2 — 2026-10-19

### Operations

- Added `hosting_cdn_disable` — Disable CDN
- Added `hosting_cdn_enable` — Enable CDN
- Added `hosting_cdn_purge-cache` — Purge CDN cache
- Added `hosting_cdn_status` — Get CDN status
- Changed the description of `hosting_cache_clear-website`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.2.1 — 2026-10-19

### Operations

- Changed the description of `hosting_websites_list-setups`
- Changed the description and input schema of `hosting_websites_start-setup`
- Changed the description and input schema of `wordpress_installations_install`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.2.0 — 2026-10-19

### Operations

- Added `hosting_deploy` — Deploy website, nodejs app, WordPress plugin or theme
- Added `hosting_get-deployment` — Get deployment status, build status, build logs and failure analysis
- Hid 24 operations from search (they still run through `execute`): `hosting_import-wordpress-website`, `hosting_deploy-wordpress-plugin`, `hosting_deploy-wordpress-theme`, `hosting_deploy-js-application`, `hosting_deploy-static-website`, `hosting_list-js-deployments`, `hosting_show-js-deployment-logs`, `hosting_files_generate-upload-url`, `hosting_git_auto-deployment-settings`, `hosting_git_update-auto-deployment-settings`, `hosting_git_list-installations`, `hosting_git_list-installation-repositories`, `hosting_nodejs_list-builds`, `hosting_nodejs_start-build`, `hosting_nodejs_build-settings`, `hosting_nodejs_update-build-settings`, `hosting_nodejs_build-settings-from-archive`, `hosting_nodejs_analyse-failed-build`, `hosting_nodejs_build`, `hosting_nodejs_build-logs`, `hosting_websites_deploy-static-site-archive`, `wordpress_installations_import-website`, `wordpress_plugins_deploy`, `wordpress_themes_deploy`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Bundled agent skills: 6 files
- Request handling and authentication: 4 files
- Server instructions: 4 files
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Server entry points: `src/servers/agency-hosting.js`, `src/servers/agency-hosting.ts`
- Build and packaging: `types.d.ts`

## v3.1.0 — 2026-10-16

### Operations

- Changed the description and input schema of `ecommerce_products_update`
- Changed the input schema of `ecommerce_products_create-physical`
- Changed the description and input schema of `ecommerce_product-variants_update-in-batch`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v3.0.0 — 2026-10-15

### Operations

- Added `wordpress_ai-content_generation-result` — Get generation result
- Changed the description of `wordpress_ai-content_generate-images`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.18.0 — 2026-10-15

### Operations

- Changed the description and input schema of `hosting_websites_start-setup`
- Changed the description and input schema of `hosting_websites_create`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.17.1 — 2026-10-15

### Operations

- Renamed `agent-readiness_scans_run-website` → `agent-readiness_scans_run`
- Renamed `agent-readiness_scans_website` → `agent-readiness_scans_get`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.17.0 — 2026-10-15

### Operations

- Added `agent-readiness_checks_list` — List checks
- Added `agent-readiness_scans_run-website` — Run website scan
- Added `agent-readiness_scans_website` — Get website scan

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`
- Server entry points: `src/servers/agent-readiness.js`, `src/servers/agent-readiness.ts`

## v2.16.0 — 2026-10-14

No changes to the published artifact.

## v2.15.0 — 2026-10-14

### Operations

- Added `hosting_headless_submit-build-report` — Submit headless build report

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.14.0 — 2026-10-14

### Operations

- Added `wordpress_ai-content_generate-images` — Generate images

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.13.1 — 2026-10-14

### Operations

- Changed the description of `wordpress_installations_list`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.13.0 — 2026-10-12

### Operations

- Added `reach_profiles_connect-sending-domain` — Connect sending domain
- Added `reach_profiles_delete-sending-domain` — Delete sending domain
- Added `reach_profiles_settings` — Get profile settings
- Added `reach_profiles_update-settings` — Update profile settings

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.12.0 — 2026-10-12

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v2.11.0 — 2026-10-09

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v2.10.0 — 2026-10-09

### Operations

- Added `vps_ssh-keys_list-virtual-machine` — List virtual machine SSH keys
- Added `vps_ssh-keys_add-virtual-machine` — Add virtual machine SSH keys
- Added `vps_ssh-keys_remove-virtual-machine` — Remove virtual machine SSH keys
- Changed the description of `vps_public-keys_attach`
- Changed the description of `vps_public-keys_delete`
- Changed the description of `vps_public-keys_list`
- Changed the description of `vps_public-keys_create`
- Changed the description of `vps_virtual-machines_attached-public-keys`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.9.1 — 2026-10-08

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v2.9.0 — 2026-10-07

### Operations

- Changed the description and input schema of `horizons_websites_publish`
- Changed the description of `horizons_websites_get`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.8.0 — 2026-10-06

### Operations

- Added `hosting_websites_start-setup` — Start website setup
- Changed the description and input schema of `hosting_websites_list-setups`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.7.3 — 2026-10-05

### Operations

- Changed the description and input schema of `wordpress_installations_install`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.7.2 — 2026-10-05

### Operations

- Changed the description of `hosting_orders_list`
- Changed the description of `hosting_websites_create`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.7.1 — 2026-10-05

### Operations

- Added `hosting_git_deploy-website-repository` — Deploy website Git repository
- Added `hosting_git_list-website-repositories` — List website Git repositories
- Added `hosting_git_ssh-public-key` — Get Git SSH public key
- Added `hosting_git_generate-ssh-key` — Generate Git SSH key

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.7.0 — 2026-10-01

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v2.6.0 — 2026-09-30

### Operations

- Changed the input schema of `billing_catalog_list`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v2.5.1 — 2026-09-30

### Also in this release

- Bundled agent skills: 5 files
- Server instructions: `src/core/instructions.js`, `src/core/instructions.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v2.5.0 — 2026-09-30

### Also in this release

- Dependencies: `package-lock.json`
- Other files: `src/core/skills.js`, `src/core/skills.ts`
- Bundled agent skills: 6 files

## v2.4.0 — 2026-09-29

### Operations

- Added `domains_transfer_start` — Start domain transfer

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.3.0 — 2026-09-28

### Operations

- Added `hosting_websites_list-setups` — List website setups
- Changed the description of `hosting_databases_create-remote-connection`
- Changed the description of `hosting_files_generate-upload-url`
- Changed the description of `hosting_websites_list`
- Changed the description of `hosting_websites_create`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.2.0 — 2026-09-28

### Also in this release

- Dependencies: `package-lock.json`, `package.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Server entry points: `src/servers/all.js`, `src/servers/all.ts`
- Other files: `src/core/skills.js`, `src/core/skills.ts`

## v2.1.0 — 2026-09-28

### Operations

- Added `agency-hosting_deploy-node-static-website` — Deploy node-static website
- Added `agency-hosting_deploy-php-application` — Deploy PHP application
- Added `hosting_import-wordpress-website` — Import WordPress website
- Added `hosting_deploy-wordpress-plugin` — Deploy WordPress plugin
- Added `hosting_deploy-wordpress-theme` — Deploy WordPress theme
- Added `hosting_deploy-js-application` — Deploy JavaScript application
- Added `hosting_deploy-static-website` — Deploy static website
- Added `hosting_list-js-deployments` — List JavaScript deployments
- Added `hosting_show-js-deployment-logs` — Show JavaScript deployment logs
- Removed `agency-hosting_deployNodeStaticWebsite`
- Removed `agency-hosting_deployPhpApplication`
- Removed `hosting_importWordpressWebsite`
- Removed `hosting_deployWordpressPlugin`
- Removed `hosting_deployWordpressTheme`
- Removed `hosting_deployJsApplication`
- Removed `hosting_deployStaticWebsite`
- Removed `hosting_listJsDeployments`
- Removed `hosting_showJsDeploymentLogs`
- Renamed `agency-hosting_listAvailableDatacentersV1` → `agency-hosting_datacenters_list`
- Renamed `agency-hosting_changeWebsiteDomainV1` → `agency-hosting_domains_change-website`
- Renamed `agency-hosting_linkDomainToWebsiteV1` → `agency-hosting_domains_link-to-website`
- Renamed `agency-hosting_listDomainsV1` → `agency-hosting_domains_list`
- Renamed `agency-hosting_unlinkDomainFromWebsiteV1` → `agency-hosting_domains_unlink-from-website`
- Renamed `agency-hosting_generateUploadURLV1` → `agency-hosting_files_generate-upload-url`
- Renamed `agency-hosting_importWebsiteFromArchiveV1` → `agency-hosting_files_import-website-from-archive`
- Renamed `agency-hosting_listAgencyPlanOrderDiskUsageMetricsV1` → `agency-hosting_metrics_list-plan-order-disk-usage`
- Renamed `agency-hosting_listOrdersV1` → `agency-hosting_orders_list`
- Renamed `agency-hosting_listOrderResourceUsageMetricsV1` → `agency-hosting_metrics_list-order-resource-usage`
- Renamed `agency-hosting_listPHPExtensionsForAWebsiteV1` → `agency-hosting_php_list-extensions-for-website`
- Renamed `agency-hosting_replaceWebsitePHPExtensionsV1` → `agency-hosting_php_replace-website-extensions`
- Renamed `agency-hosting_listPHPOptionsForAWebsiteV1` → `agency-hosting_php_list-options-for-website`
- Renamed `agency-hosting_replaceWebsitePHPOptionsV1` → `agency-hosting_php_replace-website-options`
- Renamed `agency-hosting_listAvailablePHPVersionsForAnOrderV1` → `agency-hosting_php_list-versions-for-order`
- Renamed `agency-hosting_listAvailablePHPVersionsForAWebsiteV1` → `agency-hosting_php_list-versions-for-website`
- Renamed `agency-hosting_updateWebsitePHPVersionV1` → `agency-hosting_php_update-website-version`
- Renamed `agency-hosting_createANewWebsiteV1` → `agency-hosting_website-setups_create`
- Renamed `agency-hosting_getWebsiteSetupStatusV1` → `agency-hosting_website-setups_status`
- Renamed `agency-hosting_reinstallWebsiteSSLV1` → `agency-hosting_ssl_reinstall-website`
- Renamed `agency-hosting_installWebsiteSSLV1` → `agency-hosting_ssl_install-website`
- Renamed `agency-hosting_getWebsiteSSLStatusV1` → `agency-hosting_ssl_website-status`
- Renamed `agency-hosting_uninstallWebsiteSSLV1` → `agency-hosting_ssl_uninstall-website`
- Renamed `agency-hosting_buildWebsiteNodeJSAssetsV1` → `agency-hosting_websites_build-nodejs-assets`
- Renamed `agency-hosting_clearWebsiteCacheV1` → `agency-hosting_cache_clear-website`
- Renamed `agency-hosting_listWebsiteCronJobsV1` → `agency-hosting_cron-jobs_list-website`
- Renamed `agency-hosting_createWebsiteCronJobV1` → `agency-hosting_cron-jobs_create-website`
- Renamed `agency-hosting_deleteWebsiteCronJobV1` → `agency-hosting_cron-jobs_delete-website`
- Renamed `agency-hosting_listWebsiteDatabasesV1` → `agency-hosting_databases_list-website`
- Renamed `agency-hosting_createWebsiteDatabaseV1` → `agency-hosting_databases_create-website`
- Renamed `agency-hosting_deleteWebsiteDatabaseV1` → `agency-hosting_databases_delete-website`
- Renamed `agency-hosting_createWebsiteDatabaseUserV1` → `agency-hosting_databases_create-website-user`
- Renamed `agency-hosting_deleteWebsiteDatabaseUserV1` → `agency-hosting_databases_delete-website-user`
- Renamed `agency-hosting_getWebsiteDetailsV1` → `agency-hosting_websites_get`
- Renamed `agency-hosting_deleteWebsiteV1` → `agency-hosting_websites_delete`
- Renamed `agency-hosting_listAgencyPlanWebsitesV1` → `agency-hosting_websites_list-plan`
- Renamed `agency-hosting_listWebsiteProcessesV1` → `agency-hosting_websites_list-processes`
- Renamed `agency-hosting_changeWordPressVersionV1` → `agency-hosting_wordpress_change-version`
- Renamed `agency-hosting_getWordPressSettingsV1` → `agency-hosting_wordpress_settings`
- Renamed `agency-hosting_listAvailableWordPressVersionsV1` → `agency-hosting_wordpress_list-versions`
- Renamed `billing_getCatalogItemListV1` → `billing_catalog_list`
- Renamed `billing_createPurchaseOrderV1` → `billing_orders_create-purchase`
- Renamed `billing_setDefaultPaymentMethodV1` → `billing_payment-methods_set-default`
- Renamed `billing_deletePaymentMethodV1` → `billing_payment-methods_delete`
- Renamed `billing_getPaymentMethodListV1` → `billing_payment-methods_list`
- Renamed `billing_getSubscriptionListV1` → `billing_subscriptions_list`
- Renamed `billing_disableAutoRenewalV1` → `billing_subscriptions_disable-auto-renewal`
- Renamed `billing_enableAutoRenewalV1` → `billing_subscriptions_enable-auto-renewal`
- Renamed `billing_renewSubscriptionV1` → `billing_subscriptions_renew`
- Renamed `DNS_getDNSSnapshotV1` → `dns_snapshots_get`
- Renamed `DNS_getDNSSnapshotListV1` → `dns_snapshots_list`
- Renamed `DNS_restoreDNSSnapshotV1` → `dns_snapshots_restore`
- Renamed `DNS_getDNSRecordsV1` → `dns_records_list`
- Renamed `DNS_updateDNSRecordsV1` → `dns_records_update`
- Renamed `DNS_deleteDNSRecordsV1` → `dns_records_delete`
- Renamed `DNS_resetDNSRecordsV1` → `dns_records_reset`
- Renamed `DNS_validateDNSRecordsV1` → `dns_records_validate`
- Renamed `v2_getDomainVerificationsDIRECT` → `domains_verifications_direct`
- Renamed `domains_suggestDomainNamesFromADescriptionV1` → `domains_availability_suggest-names-from-description`
- Renamed `domains_suggestDomainNamesFromADomainV1` → `domains_availability_suggest-names-from`
- Renamed `domains_checkDomainAvailabilityV1` → `domains_availability_check`
- Renamed `domains_getDomainForwardingV1` → `domains_forwarding_get`
- Renamed `domains_updateDomainForwardingV1` → `domains_forwarding_update`
- Renamed `domains_deleteDomainForwardingV1` → `domains_forwarding_delete`
- Renamed `domains_createDomainForwardingV1` → `domains_forwarding_create`
- Renamed `domains_getPendingIRTPVerificationV1` → `domains_whois_pending-irtp-verification`
- Renamed `domains_cancelPendingIRTPVerificationV1` → `domains_whois_cancel-pending-irtp-verification`
- Renamed `domains_getIncomingDomainMoveV1` → `domains_move_incoming`
- Renamed `domains_acceptIncomingDomainMoveV1` → `domains_move_accept-incoming`
- Renamed `domains_rejectIncomingDomainMoveV1` → `domains_move_reject-incoming`
- Renamed `domains_getIncomingDomainMoveListV1` → `domains_move_incoming-list`
- Renamed `domains_getOutgoingDomainMoveV1` → `domains_move_outgoing`
- Renamed `domains_startOutgoingDomainMoveV1` → `domains_move_start-outgoing`
- Renamed `domains_cancelOutgoingDomainMoveV1` → `domains_move_cancel-outgoing`
- Renamed `domains_getOutgoingDomainMoveListV1` → `domains_move_outgoing-list`
- Renamed `domains_getDomainAuthorizationCodeV1` → `domains_portfolio_authorization-code`
- Renamed `domains_claimFreeDomainV1` → `domains_portfolio_claim-free`
- Renamed `domains_enableDomainLockV1` → `domains_portfolio_enable-lock`
- Renamed `domains_disableDomainLockV1` → `domains_portfolio_disable-lock`
- Renamed `domains_getDomainDetailsV1` → `domains_portfolio_get`
- Renamed `domains_getDomainListV1` → `domains_portfolio_list`
- Renamed `domains_purchaseNewDomainV1` → `domains_portfolio_purchase`
- Renamed `domains_enablePrivacyProtectionV1` → `domains_portfolio_enable-privacy-protection`
- Renamed `domains_disablePrivacyProtectionV1` → `domains_portfolio_disable-privacy-protection`
- Renamed `domains_getDomainRenewalInformationV1` → `domains_portfolio_renewal-information`
- Renamed `domains_completeDomainSetupV1` → `domains_portfolio_complete-setup`
- Renamed `domains_updateDomainNameserversV1` → `domains_portfolio_update-nameservers`
- Renamed `domains_claimFreeDomainTransferV1` → `domains_transfer_claim-free`
- Renamed `domains_getTransferV1` → `domains_transfer_get`
- Renamed `domains_getTransferListV1` → `domains_transfer_list`
- Renamed `domains_changeWHOISProfileForDomainV1` → `domains_whois_change-for`
- Renamed `domains_setWHOISProfileAsDefaultV1` → `domains_whois_set-as-default`
- Renamed `domains_unsetDefaultWHOISProfileV1` → `domains_whois_unset-default`
- Renamed `domains_getWHOISProfileV1` → `domains_whois_get`
- Renamed `domains_deleteWHOISProfileV1` → `domains_whois_delete`
- Renamed `domains_getWHOISProfileListV1` → `domains_whois_list`
- Renamed `domains_createWHOISProfileV1` → `domains_whois_create`
- Renamed `domains_getWHOISProfileUsageV1` → `domains_whois_usage`
- Renamed `ecommerce_listDiscountsV1` → `ecommerce_discounts_list`
- Renamed `ecommerce_createADiscountV1` → `ecommerce_discounts_create`
- Renamed `ecommerce_getCustomStorefrontSetupInstructionsV1` → `ecommerce_miscellaneous_custom-storefront-setup-instructions`
- Renamed `ecommerce_cancelAnOrderV1` → `ecommerce_orders_cancel`
- Renamed `ecommerce_fulfilAnOrderV1` → `ecommerce_orders_fulfil`
- Renamed `ecommerce_listStoreOrdersV1` → `ecommerce_orders_list-store`
- Renamed `ecommerce_retrieveAnOrderV1` → `ecommerce_orders_retrieve`
- Renamed `ecommerce_enableManualPaymentMethodV1` → `ecommerce_payments_enable-manual-method`
- Renamed `ecommerce_createAPaymentProviderConnectLinkV1` → `ecommerce_payments_create-provider-connect-link`
- Renamed `ecommerce_listStorePaymentProvidersV1` → `ecommerce_payments_list-store-providers`
- Renamed `ecommerce_createAProductImageUploadURLV1` → `ecommerce_products_create-image-upload-url`
- Renamed `ecommerce_deleteAProductV1` → `ecommerce_products_delete`
- Renamed `ecommerce_updateAProductV1` → `ecommerce_products_update`
- Renamed `ecommerce_createDigitalProductV1` → `ecommerce_products_create-digital`
- Renamed `ecommerce_listProductsV1` → `ecommerce_products_list`
- Renamed `ecommerce_createPhysicalProductV1` → `ecommerce_products_create-physical`
- Renamed `ecommerce_uploadAndAttachAProductImageV1` → `ecommerce_products_upload-and-attach-image`
- Renamed `ecommerce_listSalesChannelsV1` → `ecommerce_sales-channels_list`
- Renamed `ecommerce_createASalesChannelV1` → `ecommerce_sales-channels_create`
- Renamed `ecommerce_updateSalesChannelV1` → `ecommerce_sales-channels_update`
- Renamed `ecommerce_setStoreShippingV1` → `ecommerce_shipping_set-store`
- Renamed `ecommerce_deleteStoreV1` → `ecommerce_stores_delete`
- Renamed `ecommerce_getStoresV1` → `ecommerce_stores_list`
- Renamed `ecommerce_createStoreV1` → `ecommerce_stores_create`
- Renamed `ecommerce_getStoreMetadataV1` → `ecommerce_stores_metadata`
- Renamed `ecommerce_updateProductVariantsInBatchV1` → `ecommerce_product-variants_update-in-batch`
- Renamed `ecommerce_deleteAProductVariantV1` → `ecommerce_product-variants_delete`
- Renamed `ecommerce_listProductVariantsV1` → `ecommerce_product-variants_list`
- Renamed `ecommerce_createAProductVariantV1` → `ecommerce_product-variants_create`
- Renamed `horizons_cloneWebsiteV1` → `horizons_websites_clone`
- Renamed `horizons_getWebsiteListV1` → `horizons_websites_list`
- Renamed `horizons_createWebsiteV1` → `horizons_websites_create`
- Renamed `horizons_editWebsiteV1` → `horizons_websites_edit`
- Renamed `horizons_publishWebsiteV1` → `horizons_websites_publish`
- Renamed `horizons_getWebsiteV1` → `horizons_websites_get`
- Renamed `hosting_clearWebsiteCacheV1` → `hosting_cache_clear-website`
- Renamed `hosting_toggleCachelessModeV1` → `hosting_cache_toggle-cacheless`
- Renamed `hosting_toggleWebsiteCacheV1` → `hosting_cache_toggle-website`
- Renamed `hosting_listAccountCronJobsV1` → `hosting_cron-jobs_list`
- Renamed `hosting_createAccountCronJobV1` → `hosting_cron-jobs_create`
- Renamed `hosting_deleteAccountCronJobV1` → `hosting_cron-jobs_delete`
- Renamed `hosting_getCronJobOutputV1` → `hosting_cron-jobs_output`
- Renamed `hosting_changeDatabasePasswordV1` → `hosting_databases_change-password`
- Renamed `hosting_listAccountDatabasesV1` → `hosting_databases_list`
- Renamed `hosting_createAccountDatabaseV1` → `hosting_databases_create`
- Renamed `hosting_deleteAccountDatabaseV1` → `hosting_databases_delete`
- Renamed `hosting_createDatabaseRemoteConnectionV1` → `hosting_databases_create-remote-connection`
- Renamed `hosting_deleteDatabaseRemoteConnectionV1` → `hosting_databases_delete-remote-connection`
- Renamed `hosting_listDatabaseRemoteConnectionsV1` → `hosting_databases_list-remote-connections`
- Renamed `hosting_repairDatabaseV1` → `hosting_databases_repair`
- Renamed `hosting_setupWebsiteDatabaseV1` → `hosting_databases_setup-website`
- Renamed `hosting_getPhpMyAdminLinkV1` → `hosting_databases_phpmyadmin-link`
- Renamed `hosting_listAvailableDatacentersV1` → `hosting_datacenters_list`
- Renamed `hosting_generateAFreeSubdomainV1` → `hosting_domains_generate-free-subdomain`
- Renamed `hosting_listWebsiteParkedDomainsV1` → `hosting_domains_list-website-parked`
- Renamed `hosting_createWebsiteParkedDomainV1` → `hosting_domains_create-website-parked`
- Renamed `hosting_deleteWebsiteParkedDomainV1` → `hosting_domains_delete-website-parked`
- Renamed `hosting_listWebsiteSubdomainsV1` → `hosting_domains_list-website-subdomains`
- Renamed `hosting_createWebsiteSubdomainV1` → `hosting_domains_create-website-subdomain`
- Renamed `hosting_deleteWebsiteSubdomainV1` → `hosting_domains_delete-website-subdomain`
- Renamed `hosting_verifyDomainOwnershipV1` → `hosting_domains_verify-ownership`
- Renamed `hosting_generateUploadURLV1` → `hosting_files_generate-upload-url`
- Renamed `hosting_listWebsiteFilesAndDirectoriesV1` → `hosting_files_list-website-and-directories`
- Renamed `hosting_getWebsiteFileContentV1` → `hosting_files_website-content`
- Renamed `hosting_getGitAutoDeploymentSettingsV1` → `hosting_git_auto-deployment-settings`
- Renamed `hosting_updateGitAutoDeploymentSettingsV1` → `hosting_git_update-auto-deployment-settings`
- Renamed `hosting_deleteGitAutoDeploymentSettingsV1` → `hosting_git_delete-auto-deployment-settings`
- Renamed `hosting_listGitInstallationsV1` → `hosting_git_list-installations`
- Renamed `hosting_listGitInstallationRepositoriesV1` → `hosting_git_list-installation-repositories`
- Renamed `hosting_listNodeJSBuildsV1` → `hosting_nodejs_list-builds`
- Renamed `hosting_startNode_jsBuildV1` → `hosting_nodejs_start-build`
- Renamed `hosting_getNode_jsBuildSettingsV1` → `hosting_nodejs_build-settings`
- Renamed `hosting_updateNode_jsBuildSettingsV1` → `hosting_nodejs_update-build-settings`
- Renamed `hosting_getNode_jsBuildSettingsFromArchiveV1` → `hosting_nodejs_build-settings-from-archive`
- Renamed `hosting_listNode_jsEnvironmentVariablesV1` → `hosting_nodejs_list-environment-variables`
- Renamed `hosting_replaceNode_jsEnvironmentVariablesV1` → `hosting_nodejs_replace-environment-variables`
- Renamed `hosting_analyseFailedNode_jsBuildV1` → `hosting_nodejs_analyse-failed-build`
- Renamed `hosting_getNode_jsBuildDetailsV1` → `hosting_nodejs_build`
- Renamed `hosting_getNodeJSBuildLogsV1` → `hosting_nodejs_build-logs`
- Renamed `hosting_getNode_jsRuntimeLogsV1` → `hosting_nodejs_runtime-logs`
- Renamed `hosting_clearNode_jsRuntimeLogsV1` → `hosting_nodejs_clear-runtime-logs`
- Renamed `hosting_restartNode_jsApplicationV1` → `hosting_nodejs_restart-application`
- Renamed `hosting_listNode_jsVulnerabilitiesV1` → `hosting_nodejs_list-vulnerabilities`
- Renamed `hosting_patchNode_jsVulnerabilitiesV1` → `hosting_nodejs_patch-vulnerabilities`
- Renamed `hosting_listOrdersV1` → `hosting_orders_list`
- Renamed `hosting_resetPHPExtensionsV1` → `hosting_php_reset-extensions`
- Renamed `hosting_getPHPDetailsV1` → `hosting_php_get`
- Renamed `hosting_getPHPInfoV1` → `hosting_php_info`
- Renamed `hosting_updatePHPExtensionsV1` → `hosting_php_update-extensions`
- Renamed `hosting_updatePHPOptionsV1` → `hosting_php_update-options`
- Renamed `hosting_updatePHPVersionV1` → `hosting_php_update-version`
- Renamed `hosting_listWebsiteRedirectsV1` → `hosting_redirects_list-website`
- Renamed `hosting_createWebsiteRedirectV1` → `hosting_redirects_create-website`
- Renamed `hosting_deleteWebsiteRedirectV1` → `hosting_redirects_delete-website`
- Renamed `hosting_installSSLV1` → `hosting_ssl_install`
- Renamed `hosting_getSSLStatusV1` → `hosting_ssl_status`
- Renamed `hosting_toggleHTTPSRedirectV1` → `hosting_ssl_toggle-https-redirect`
- Renamed `hosting_uninstallSSLV1` → `hosting_ssl_uninstall`
- Renamed `hosting_listWebsitesV1` → `hosting_websites_list`
- Renamed `hosting_createWebsiteV1` → `hosting_websites_create`
- Renamed `hosting_deployStaticSiteArchiveV1` → `hosting_websites_deploy-static-site-archive`
- Renamed `hosting_deleteWebsiteV1` → `hosting_websites_delete`
- Renamed `mail_createAliasV1` → `mail_aliases_create-alias`
- Renamed `mail_deleteAliasV1` → `mail_aliases_delete-alias`
- Renamed `mail_listAliasesV1` → `mail_aliases_list`
- Renamed `mail_createAPITokenV1` → `mail_api-tokens_create`
- Renamed `mail_revokeAPITokenV1` → `mail_api-tokens_revoke`
- Renamed `mail_listAPITokensV1` → `mail_api-tokens_list`
- Renamed `mail_createAutoreplyV1` → `mail_autoreplies_create`
- Renamed `mail_updateAutoreplyV1` → `mail_autoreplies_update`
- Renamed `mail_deleteAutoreplyV1` → `mail_autoreplies_delete`
- Renamed `mail_listAutorepliesV1` → `mail_autoreplies_list`
- Renamed `mail_createCatchAllV1` → `mail_catchalls_create-catch-all`
- Renamed `mail_deleteCatchAllV1` → `mail_catchalls_delete-catch-all`
- Renamed `mail_listCatchAllsV1` → `mail_catchalls_list-catch-alls`
- Renamed `mail_resendCatchAllConfirmationV1` → `mail_catchalls_resend-catch-all-confirmation`
- Renamed `mail_createForwarderV1` → `mail_forwarders_create`
- Renamed `mail_deleteForwarderV1` → `mail_forwarders_delete`
- Renamed `mail_listForwardersV1` → `mail_forwarders_list`
- Renamed `mail_resendForwarderConfirmationV1` → `mail_forwarders_resend-confirmation`
- Renamed `mail_updateForwarderKeepCopySettingV1` → `mail_forwarders_update-keep-copy-setting`
- Renamed `mail_listAccessLogsV1` → `mail_logs_list-access`
- Renamed `mail_listActionLogsV1` → `mail_logs_list-action`
- Renamed `mail_listInboundLogsV1` → `mail_logs_list-inbound`
- Renamed `mail_listMailboxActionLogsV1` → `mail_logs_list-mailbox-action`
- Renamed `mail_listOutboundLogsV1` → `mail_logs_list-outbound`
- Renamed `mail_listMailboxesV1` → `mail_mailboxes_list`
- Renamed `mail_createMailboxV1` → `mail_mailboxes_create-mailbox`
- Renamed `mail_deleteMailboxV1` → `mail_mailboxes_delete-mailbox`
- Renamed `mail_changeMailboxPasswordV1` → `mail_mailboxes_change-mailbox-password`
- Renamed `mail_listOrdersV1` → `mail_orders_list`
- Renamed `mail_getOrderPlanV1` → `mail_orders_plan`
- Renamed `mail_createWebhookV1` → `mail_webhooks_create`
- Renamed `mail_listWebhookDeliveryLogsV1` → `mail_webhooks_list-delivery-logs`
- Renamed `mail_getWebhookV1` → `mail_webhooks_get`
- Renamed `mail_deleteWebhookV1` → `mail_webhooks_delete`
- Renamed `mail_updateWebhookV1` → `mail_webhooks_update`
- Renamed `mail_listWebhooksV1` → `mail_webhooks_list`
- Renamed `mail_regenerateWebhookSecretV1` → `mail_webhooks_regenerate-secret`
- Renamed `mail_testWebhookV1` → `mail_webhooks_test`
- Renamed `reach_getAutomationDetailsV1` → `reach_automations_get`
- Renamed `reach_listAutomationsV1` → `reach_automations_list`
- Renamed `reach_listAutomationStepsV1` → `reach_automations_list-steps`
- Renamed `reach_getCampaignDetailsV1` → `reach_campaigns_get`
- Renamed `reach_listCampaignsV1` → `reach_campaigns_list`
- Renamed `reach_createADraftCampaignV1` → `reach_campaigns_create-draft`
- Renamed `reach_getCampaignPerformanceV1` → `reach_campaigns_performance`
- Renamed `reach_deleteAContactV1` → `reach_contacts_delete`
- Renamed `reach_deleteAContactFieldV1` → `reach_contact-fields_delete`
- Renamed `reach_updateAContactFieldV1` → `reach_contact-fields_update`
- Renamed `reach_listContactFieldsV1` → `reach_contact-fields_list`
- Renamed `reach_createAContactFieldV1` → `reach_contact-fields_create`
- Renamed `reach_listContactGroupsV1` → `reach_contacts_list-groups`
- Renamed `reach_listContactsV1` → `reach_contacts_list`
- Renamed `reach_createANewContactV1` → `reach_contacts_create`
- Renamed `reach_getContactDetailsV1` → `reach_contacts_get`
- Renamed `reach_deleteAProfileContactV1` → `reach_contacts_delete-profile`
- Renamed `reach_updateAContactV1` → `reach_contacts_update`
- Renamed `reach_createContactsInBulkV1` → `reach_contacts_create-in-bulk`
- Renamed `reach_listProfileContactsV1` → `reach_contacts_list-profile`
- Renamed `reach_createNewContactsV1` → `reach_contacts_create-bulk`
- Renamed `reach_listSegmentsV1` → `reach_segments_list`
- Renamed `reach_createANewContactSegmentV1` → `reach_segments_create`
- Renamed `reach_countProfileSegmentContactsV1` → `reach_segments_count-profile-contacts`
- Renamed `reach_listProfileSegmentContactsV1` → `reach_segments_list-profile-contacts`
- Renamed `reach_getProfileSegmentDetailsV1` → `reach_segments_profile`
- Renamed `reach_updateAProfileSegmentV1` → `reach_segments_update-profile`
- Renamed `reach_deleteAProfileSegmentV1` → `reach_segments_delete-profile`
- Renamed `reach_listSegmentFilterAttributesV1` → `reach_segments_list-filter-attributes`
- Renamed `reach_previewContactsMatchingConditionsV1` → `reach_segments_preview-contacts-matching-conditions`
- Renamed `reach_listProfileSegmentsV1` → `reach_segments_list-profile`
- Renamed `reach_createAProfileSegmentV1` → `reach_segments_create-profile`
- Renamed `reach_listSegmentContactsV1` → `reach_segments_list-contacts`
- Renamed `reach_getSegmentDetailsV1` → `reach_segments_get`
- Renamed `reach_assignAContactToATagV1` → `reach_tags_assign-contact-to`
- Renamed `reach_removeAContactFromATagV1` → `reach_tags_remove-contact-from`
- Renamed `reach_assignContactsToATagV1` → `reach_tags_assign-contacts-to`
- Renamed `reach_removeContactsFromATagV1` → `reach_tags_remove-contacts-from`
- Renamed `reach_deleteATagV1` → `reach_tags_delete`
- Renamed `reach_renameATagV1` → `reach_tags_rename`
- Renamed `reach_listProfileTagsV1` → `reach_tags_list-profile`
- Renamed `reach_createOrFindTagsV1` → `reach_tags_create-or-find`
- Renamed `reach_getFormDetailsV1` → `reach_forms_get`
- Renamed `reach_deleteFormV1` → `reach_forms_delete`
- Renamed `reach_listFormsV1` → `reach_forms_list`
- Renamed `reach_getProfileDomainDNSStatusV1` → `reach_profiles_domain-dns-status`
- Renamed `reach_getConnectedSendingDomainV1` → `reach_profiles_connected-sending-domain`
- Renamed `reach_listPlanFeatureAccessV1` → `reach_profiles_list-plan-feature-access`
- Renamed `reach_getRemainingPlanLimitsV1` → `reach_profiles_remaining-plan-limits`
- Renamed `reach_listProfilesV1` → `reach_profiles_list`
- Renamed `reach_listEmailTemplatesV1` → `reach_templates_list-email`
- Renamed `reach_createAnEmailTemplateV1` → `reach_templates_create-email`
- Renamed `VPS_getDataCenterListV1` → `vps_data-centers_list`
- Renamed `VPS_getProjectContainersV1` → `vps_docker_containers`
- Renamed `VPS_getProjectContentsV1` → `vps_docker_get`
- Renamed `VPS_deleteProjectV1` → `vps_docker_delete`
- Renamed `VPS_getProjectListV1` → `vps_docker_list`
- Renamed `VPS_createNewProjectV1` → `vps_docker_create`
- Renamed `VPS_getProjectLogsV1` → `vps_docker_logs`
- Renamed `VPS_restartProjectV1` → `vps_docker_restart`
- Renamed `VPS_startProjectV1` → `vps_docker_start`
- Renamed `VPS_stopProjectV1` → `vps_docker_stop`
- Renamed `VPS_updateProjectV1` → `vps_docker_update`
- Renamed `VPS_activateFirewallV1` → `vps_firewall_activate`
- Renamed `VPS_deactivateFirewallV1` → `vps_firewall_deactivate`
- Renamed `VPS_getFirewallDetailsV1` → `vps_firewall_get`
- Renamed `VPS_deleteFirewallV1` → `vps_firewall_delete`
- Renamed `VPS_getFirewallListV1` → `vps_firewall_list`
- Renamed `VPS_createNewFirewallV1` → `vps_firewall_create`
- Renamed `VPS_updateFirewallRuleV1` → `vps_firewall_update-rule`
- Renamed `VPS_deleteFirewallRuleV1` → `vps_firewall_delete-rule`
- Renamed `VPS_replaceAllFirewallRulesInGroupV1` → `vps_firewall_replace-all-rules-in-group`
- Renamed `VPS_createFirewallRuleV1` → `vps_firewall_create-rule`
- Renamed `VPS_syncFirewallToAllAssignedVMsV1` → `vps_firewall_sync-to-all-assigned-v-ms`
- Renamed `VPS_syncFirewallV1` → `vps_firewall_sync`
- Renamed `VPS_getPostInstallScriptV1` → `vps_post-install-scripts_get`
- Renamed `VPS_updatePostInstallScriptV1` → `vps_post-install-scripts_update`
- Renamed `VPS_deletePostInstallScriptV1` → `vps_post-install-scripts_delete`
- Renamed `VPS_getPostInstallScriptsV1` → `vps_post-install-scripts_list`
- Renamed `VPS_createPostInstallScriptV1` → `vps_post-install-scripts_create`
- Renamed `VPS_attachPublicKeyV1` → `vps_public-keys_attach`
- Renamed `VPS_deletePublicKeyV1` → `vps_public-keys_delete`
- Renamed `VPS_getPublicKeysV1` → `vps_public-keys_list`
- Renamed `VPS_createPublicKeyV1` → `vps_public-keys_create`
- Renamed `VPS_getTemplateDetailsV1` → `vps_templates_get`
- Renamed `VPS_getTemplatesV1` → `vps_templates_list`
- Renamed `VPS_getActionDetailsV1` → `vps_actions_get`
- Renamed `VPS_getActionsV1` → `vps_actions_list`
- Renamed `VPS_getAttachedPublicKeysV1` → `vps_virtual-machines_attached-public-keys`
- Renamed `VPS_getBackupsV1` → `vps_backups_list`
- Renamed `VPS_restoreBackupV1` → `vps_backups_restore`
- Renamed `VPS_setHostnameV1` → `vps_virtual-machines_set-hostname`
- Renamed `VPS_resetHostnameV1` → `vps_virtual-machines_reset-hostname`
- Renamed `VPS_getVirtualMachineDetailsV1` → `vps_virtual-machines_get`
- Renamed `VPS_getVirtualMachinesV1` → `vps_virtual-machines_list`
- Renamed `VPS_purchaseNewVirtualMachineV1` → `vps_virtual-machines_purchase`
- Renamed `VPS_getScanMetricsV1` → `vps_monarx_scan-metrics`
- Renamed `VPS_installMonarxV1` → `vps_monarx_install`
- Renamed `VPS_uninstallMonarxV1` → `vps_monarx_uninstall`
- Renamed `VPS_getMetricsV1` → `vps_virtual-machines_metrics`
- Renamed `VPS_setNameserversV1` → `vps_virtual-machines_set-nameservers`
- Renamed `VPS_createPTRRecordV1` → `vps_ptr_create`
- Renamed `VPS_deletePTRRecordV1` → `vps_ptr_delete`
- Renamed `VPS_setPanelPasswordV1` → `vps_virtual-machines_set-panel-password`
- Renamed `VPS_startRecoveryModeV1` → `vps_recovery_start`
- Renamed `VPS_stopRecoveryModeV1` → `vps_recovery_stop`
- Renamed `VPS_recreateVirtualMachineV1` → `vps_virtual-machines_recreate`
- Renamed `VPS_restartVirtualMachineV1` → `vps_virtual-machines_restart`
- Renamed `VPS_setRootPasswordV1` → `vps_virtual-machines_set-root-password`
- Renamed `VPS_setupPurchasedVirtualMachineV1` → `vps_virtual-machines_setup`
- Renamed `VPS_getSnapshotV1` → `vps_snapshots_get`
- Renamed `VPS_createSnapshotV1` → `vps_snapshots_create`
- Renamed `VPS_deleteSnapshotV1` → `vps_snapshots_delete`
- Renamed `VPS_restoreSnapshotV1` → `vps_snapshots_restore`
- Renamed `VPS_startVirtualMachineV1` → `vps_virtual-machines_start`
- Renamed `VPS_stopVirtualMachineV1` → `vps_virtual-machines_stop`
- Renamed `hosting_showAIOptionStatusV1` → `wordpress_ai-tools_show-option-status`
- Renamed `hosting_setAIOptionStatusV1` → `wordpress_ai-tools_set-option-status`
- Renamed `hosting_checkIfWordPressInstallationsAreValidV1` → `wordpress_installations_check-if-are-valid`
- Renamed `hosting_deleteWordPressInstallationV1` → `wordpress_installations_delete`
- Renamed `hosting_detectWordPressInstallationsV1` → `wordpress_installations_detect`
- Renamed `hosting_importWordPressWebsiteV1` → `wordpress_installations_import-website`
- Renamed `hosting_installWordPressV1` → `wordpress_installations_install`
- Renamed `hosting_listWordPressInstallationsV1` → `wordpress_installations_list`
- Renamed `hosting_listAvailableWordPressCoreUpdatesV1` → `wordpress_installations_list-core-updates`
- Renamed `hosting_getInstallationJWTTokenV1` → `wordpress_installations_jwt-token`
- Renamed `hosting_showWordPressCoreVersionV1` → `wordpress_installations_show-core-version`
- Renamed `hosting_updateWordPressCoreV1` → `wordpress_installations_update-core`
- Renamed `hosting_purgeLiteSpeedCacheV1` → `wordpress_litespeed-cache_purge-lite-speed`
- Renamed `hosting_showLiteSpeedCacheStatusV1` → `wordpress_litespeed-cache_show-lite-speed-status`
- Renamed `hosting_createLoginLinksV1` → `wordpress_login_create-links`
- Renamed `hosting_showMaintenanceStatusV1` → `wordpress_maintenance_show-status`
- Renamed `hosting_toggleMaintenanceModeV1` → `wordpress_maintenance_toggle`
- Renamed `hosting_showMemcachedObjectCacheStatusV1` → `wordpress_object-cache_show-memcached-status`
- Renamed `hosting_toggleMemcachedObjectCacheV1` → `wordpress_object-cache_toggle-memcached`
- Renamed `hosting_activateWordPressPluginV1` → `wordpress_plugins_activate`
- Renamed `hosting_deactivateWordPressPluginV1` → `wordpress_plugins_deactivate`
- Renamed `hosting_deployWordPressPluginV1` → `wordpress_plugins_deploy`
- Renamed `hosting_installWordPressPluginsV1` → `wordpress_plugins_install`
- Renamed `hosting_listAvailableWordPressPluginsV1` → `wordpress_plugins_list`
- Renamed `hosting_listInstalledWordPressPluginsV1` → `wordpress_plugins_list-installed`
- Renamed `hosting_searchWordPressPluginsV1` → `wordpress_plugins_search`
- Renamed `hosting_listSuggestedWordPressPluginsV1` → `wordpress_plugins_list-suggested`
- Renamed `hosting_checkIfWooCommerceIsInstalledV1` → `wordpress_plugins_check-if-woo-commerce-is-installed`
- Renamed `hosting_uninstallWordPressPluginsV1` → `wordpress_plugins_uninstall`
- Renamed `hosting_updateHostingerWordPressPluginV1` → `wordpress_plugins_update-hostinger`
- Renamed `hosting_updateWordPressPluginsV1` → `wordpress_plugins_update`
- Renamed `hosting_activateWordPressThemeV1` → `wordpress_themes_activate`
- Renamed `hosting_deployWordPressThemeV1` → `wordpress_themes_deploy`
- Renamed `hosting_installWordPressThemeV1` → `wordpress_themes_install`
- Renamed `hosting_listInstalledWordPressThemesV1` → `wordpress_themes_list-installed`
- Renamed `hosting_listWordPressThemesV1` → `wordpress_themes_list`
- Renamed `hosting_uninstallWordPressThemesV1` → `wordpress_themes_uninstall`
- Renamed `hosting_updateWordPressThemesV1` → `wordpress_themes_update`

### Also in this release

- Documentation: `README.md`
- Bundled agent skills: 6 files
- Server instructions: `src/core/instructions.js`, `src/core/instructions.ts`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v2.0.0 — 2026-09-28

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Bundled agent skills: 6 files
- Server instructions: `src/core/instructions.js`, `src/core/instructions.ts`
- Request handling and authentication: 4 files

## v1.63.4 — 2026-09-25

### Tools

- Changed the description and input schema of `hosting_createWebsiteV1`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.63.3 — 2026-09-23

### Also in this release

- Dependencies: `package-lock.json`, `package.json`

## v1.63.2 — 2026-09-21

### Tools

- Added `hosting_setupWebsiteDatabaseV1` — Setup website database

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.63.1 — 2026-09-21

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`

## v1.63.0 — 2026-09-21

### Tools

- Added `agency-hosting_reinstallWebsiteSSLV1` — Reinstall website SSL
- Added `agency-hosting_installWebsiteSSLV1` — Install website SSL
- Added `agency-hosting_getWebsiteSSLStatusV1` — Get website SSL status
- Added `agency-hosting_uninstallWebsiteSSLV1` — Uninstall website SSL

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.62.0 — 2026-09-21

### Also in this release

- Bundled agent skills: `skills/headless/SKILL.md`, `skills/headless/references/SETUP.md`, `skills/headless/references/DATABASE.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Server entry points: 6 files
- Server instructions: `src/core/instructions.js`, `src/core/instructions.ts`

## v1.61.2 — 2026-09-21

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Other files: `.gitignore`

## v1.61.1 — 2026-09-17

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.61.0 — 2026-09-16

### Tools

- Added `hosting_installSSLV1` — Install SSL
- Added `hosting_getSSLStatusV1` — Get SSL status
- Added `hosting_toggleHTTPSRedirectV1` — Toggle HTTPS redirect
- Added `hosting_uninstallSSLV1` — Uninstall SSL

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.60.2 — 2026-09-16

### Tools

- Added `hosting_getGitAutoDeploymentSettingsV1` — Get Git auto-deployment settings
- Added `hosting_updateGitAutoDeploymentSettingsV1` — Update Git auto-deployment settings
- Added `hosting_deleteGitAutoDeploymentSettingsV1` — Delete Git auto-deployment settings
- Changed the description of `hosting_listGitInstallationsV1`
- Changed the description of `hosting_listGitInstallationRepositoriesV1`
- Changed the description and input schema of `hosting_startNode_jsBuildV1`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.60.1 — 2026-09-15

### Tools

- Added `hosting_listGitInstallationsV1` — List Git installations
- Added `hosting_listGitInstallationRepositoriesV1` — List Git installation repositories

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.60.0 — 2026-09-14

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.59.0 — 2026-09-11

### Tools

- Added `domains_completeDomainSetupV1` — Complete domain setup

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.58.1 — 2026-09-11

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.58.0 — 2026-09-09

### Tools

- Changed the description of `billing_createPurchaseOrderV1`
- Changed the description of `billing_renewSubscriptionV1`
- Changed the description of `domains_purchaseNewDomainV1`
- Changed the description of `VPS_purchaseNewVirtualMachineV1`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.57.4 — 2026-09-09

### Tools

- Changed the description and input schema of `ecommerce_uploadAndAttachAProductImageV1`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.57.3 — 2026-09-09

### Tools

- Added `horizons_cloneWebsiteV1` — Clone website
- Added `horizons_getWebsiteListV1` — Get website list
- Added `horizons_editWebsiteV1` — Edit website
- Added `horizons_publishWebsiteV1` — Publish website
- Changed the description of `horizons_createWebsiteV1`
- Changed the description of `horizons_getWebsiteV1`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.57.2 — 2026-09-07

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.57.1 — 2026-09-07

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.57.0 — 2026-09-04

### Tools

- Added `hosting_getNode_jsBuildSettingsV1` — Get Node.js build settings
- Added `hosting_updateNode_jsBuildSettingsV1` — Update Node.js build settings
- Added `hosting_analyseFailedNode_jsBuildV1` — Analyse failed Node.js build
- Added `hosting_getNode_jsBuildDetailsV1` — Get Node.js build details
- Added `hosting_getNode_jsRuntimeLogsV1` — Get Node.js runtime logs
- Added `hosting_clearNode_jsRuntimeLogsV1` — Clear Node.js runtime logs

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.56.0 — 2026-09-04

### Tools

- Added `VPS_syncFirewallToAllAssignedVMsV1` — Sync firewall to all assigned VMs
- Changed the description of `VPS_syncFirewallV1`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.55.1 — 2026-09-03

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.55.0 — 2026-09-03

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`

## v1.54.0 — 2026-09-03

### Tools

- Changed the input schema of `agency-hosting_createANewWebsiteV1`

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.53.1 — 2026-09-03

### Tools

- Added `reach_createADraftCampaignV1` — Create a draft campaign
- Added `reach_listEmailTemplatesV1` — List email templates
- Added `reach_createAnEmailTemplateV1` — Create an email template

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.53.0 — 2026-09-02

### Also in this release

- Dependencies: `package-lock.json`
- Distribution manifests: `server.json`

## v1.52.2 — 2026-09-01

No changes to the published artifact.

## v1.52.1 — 2026-09-01

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.52.0 — 2026-08-28

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
- Documentation: `README.md`
- Distribution manifests: `gemini-extension.json`, `server.json`
- Dependencies: `package-lock.json`, `package.json`
- Bundled agent skills: `skills/headless/entry/bootstrap.mjs`

## v1.51.1 — 2026-08-27

### Tools

- Changed the description and input schema of `VPS_replaceAllFirewallRulesInGroupV1`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.51.0 — 2026-08-27

### Tools

- Updated the title and annotations of 372 tools (all)

### Also in this release

- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.50.0 — 2026-08-27

### Tools

- Added `VPS_replaceAllFirewallRulesInGroupV1`

### Also in this release

- Documentation: `README.md`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.49.0 — 2026-08-27

### Also in this release

- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`

## v1.48.0 — 2026-08-26

### Tools

- Added `hosting_listNode_jsEnvironmentVariablesV1`
- Added `hosting_replaceNode_jsEnvironmentVariablesV1`

### Also in this release

- Documentation: `README.md`
- Dependencies: `package-lock.json`
- Request handling and authentication: `src/core/runtime.js`, `src/core/runtime.ts`
- Build and packaging: `types.d.ts`

## v1.47.0 — 2026-08-25

### Also in this release

- Release automation: `.github/workflows/build-release.yaml`
