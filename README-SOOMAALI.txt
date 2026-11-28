# SmartGuard Tech Website

Website responsive ah oo loogu talagalay SmartGuard Tech. Waxaa ku jira:
- Home / Hero section oo isticmaalaya logo-ga shirkadda
- Services iyo product categories
- Dalab form leh email, country code (+254 Kenya / +252 Somalia), phone, location, product iyo quantity
- Form-ku wuxuu diyaariyaa fariin WhatsApp ah oo loo diro +254795771818
- SEO basics: title, meta description, keywords, Open Graph, schema.org LocalBusiness
- Python Flask server; ma jiro Supabase ama database

## Sida VS Code loogu furo (Windows)

1. Ka fur ZIP-ka (Extract All).
2. VS Code ka dooro **File > Open Folder** oo fur folder-ka `SmartGuard_Tech_Website`.
3. Fur Terminal gudaha VS Code.
4. Ku rakib Flask:

   ```bash
   py -m venv .venv
   .venv\\Scripts\\activate
   pip install -r requirements.txt
   ```

5. Bilow website-ka:

   ```bash
   py app.py
   ```

6. Browser-ka ka fur: http://127.0.0.1:5000

## Dalabka WhatsApp

Marka qofku buuxiyo foomka, browser-ku wuxuu furayaa WhatsApp oo wata xogta dalabka. Qofku waa inuu taabtaa **Send** si fariintu kuugu soo gaarto. Website-ku ma kaydiyo email ama phone number.

## Ka hor intaadan internetka gelin

- `templates/index.html`: beddel `https://www.yourdomain.com/` ee canonical URL marka domain-ka rasmiga ah la helo.
- Hubi sawirrada internetka iyo in website-ka lagu martigeliyo HTTPS.
- `robots.txt` iyo `sitemap.xml` waxay leeyihiin domain placeholder; ku beddel domain-kaaga.
- Flask development server waxaa loogu talagalay tijaabo local ah. Hosting-ka production-ka isticmaal WSGI server/hosting taageera Python.
- WhatsApp link-ku wuxuu ku shaqaynayaa lambarka ganacsiga +254795771818. Hubi in lambarku WhatsApp ku diiwaangashan yahay.

## SEO

Google Search Console ku dar domain-kaaga, xaqiiji lahaanshaha, kadibna gudbi `/sitemap.xml`. Qoraalka iyo product details-ka si joogto ah u cusboonaysii.
