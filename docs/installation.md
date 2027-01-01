# Installation through HACS

[← Back to overview](../README.md)

All extensions come in one package and are installed together. The collection is not listed in the HACS catalog, so you add it once using its link:

```
https://github.com/ellmatt/home-assistant-extensions
```

You need a Home Assistant user with administrator rights and a GitHub account.

## Home Assistant 2026.11 or newer

HACS is already built in as the **Marketplace**.

1. Go to **Settings > Marketplace**.
2. In the upper-right corner, select **Add from link** and paste the link from above. If you have not connected GitHub yet, Home Assistant asks you to do so.
3. Open the **Home Assistant Extensions** page and select **Install**.
4. Reload your browser. If Home Assistant reports that a restart is required, restart it first.

## Home Assistant 2026.10 or older

[HACS](https://www.hacs.xyz/docs/use/) has to be installed first.

1. Open **HACS** in the sidebar.
2. In the upper-right corner, select **⋮ > Custom repositories**.
3. Paste the link from above, select the type **Dashboard** and add it.
4. Search for **Home Assistant Extensions** in HACS and download it.
5. Reload your browser.

## Next steps

You can now add the cards to your dashboard. The page of each extension explains how:

- [Todo Today](todo-today-card.md)

## Updating

New versions appear under **Settings > Updates**. Reload your browser after updating.
