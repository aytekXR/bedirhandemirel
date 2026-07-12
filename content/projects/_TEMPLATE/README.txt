TEMPLATE FOLDER — HOW TO ADD A NEW PROJECT
==========================================

ENGLISH
-------
This folder is a template. It is invisible on the website: any folder whose name
starts with an underscore ( _ ) is ignored by the site loader, so _TEMPLATE is
never rendered as a project.

To add a new project:

1. Copy this entire folder (_TEMPLATE).
2. Rename the copy to your project name in lowercase-with-dashes.
   - no spaces
   - no Turkish characters (no ı, İ, ş, ğ, ç, ö, ü)
   - no underscore at the start
   Good: atlas-coffee, nova-capital, my-new-project
   Bad:  Atlas Coffee, çiçek_projesi, _draft
3. Open project.json and fill in every field. The "tr" block is optional and
   partial: whatever you put in it overrides the English on the Turkish site,
   and anything you leave out falls back to English.
4. Put the cover image in the folder as cover.jpg  (cover.png also works).
5. Put the rest of your images in a gallery/ subfolder inside it
   (gallery/01.jpg, gallery/02.jpg, ...). They show in filename order.

Your folder should end up looking like this:

    my-new-project/
      project.json
      cover.jpg
      gallery/
        01.jpg
        02.jpg


TÜRKÇE
------
Bu klasör bir şablondur. Sitede görünmez: adı alt çizgi ( _ ) ile başlayan her
klasör site tarafından yok sayılır, bu yüzden _TEMPLATE hiçbir zaman bir proje
olarak yayımlanmaz.

Yeni bir proje eklemek için:

1. Bu klasörün tamamını (_TEMPLATE) kopyalayın.
2. Kopyanın adını, projenizin adı olacak şekilde küçük-harf-ve-tire biçiminde
   değiştirin.
   - boşluk yok
   - Türkçe karakter yok (ı, İ, ş, ğ, ç, ö, ü kullanmayın)
   - başta alt çizgi yok
   Doğru: atlas-coffee, nova-capital, yeni-projem
   Yanlış: Atlas Coffee, çiçek_projesi, _taslak
3. project.json dosyasını açıp tüm alanları doldurun. "tr" bloğu isteğe bağlıdır
   ve kısmi olabilir: içine yazdığınız her alan Türkçe sitede İngilizcesinin
   yerine geçer, yazmadığınız alanlar İngilizceye geri düşer.
4. Kapak görselini klasörün içine cover.jpg adıyla koyun (cover.png de olur).
5. Diğer görselleri klasörün içindeki gallery/ alt klasörüne koyun
   (gallery/01.jpg, gallery/02.jpg, ...). Dosya adı sırasına göre gösterilirler.

Klasörünüz sonunda şöyle görünmeli:

    yeni-projem/
      project.json
      cover.jpg
      gallery/
        01.jpg
        02.jpg
