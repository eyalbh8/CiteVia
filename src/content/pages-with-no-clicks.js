import { createArticleCopy } from '../i18n/article-copy.js';

const { copy, translations, fragments } = createArticleCopy();

export const pagesWithNoClicks = {
  slug: 'pages-with-no-clicks',
  category: 'CONTENT',
  published: '2026-12-02',
  updated: '2026-12-02',
  relatedService: 'content-creation',
  title: copy(
    'Pages with no clicks: what to keep, merge or remove',
    'Páginas sin clics: qué conservar, unir o eliminar',
    'Tıklama almayan sayfalar: hangileri kalmalı, birleşmeli veya silinmeli?',
  ),
  seoTitle: copy(
    'Pages With No Clicks: Keep, Merge or Remove?',
    'Páginas sin clics: conservar, unir o eliminar',
    'Tıklanmayan Sayfalar: Kalsın mı, Silinsin mi?',
  ),
  focusKeyphrase: copy('pages with no clicks', 'páginas sin clics', 'tıklama almayan sayfalar'),
  description: copy(
    'Review pages with no clicks before pruning content. Check reader value, choose what to keep or merge, and remove pages without breaking useful journeys.',
    'Revisa las páginas sin clics antes de eliminar contenido. Comprueba su utilidad, decide qué conservar o unir y protege los recorridos de tus lectores.',
    'Tıklama almayan sayfaları silmeden inceleyin. Okura faydasını kontrol edin, neyin kalacağına veya birleşeceğine karar verin ve yararlı yolları koruyun.',
  ),
  takeaway: copy(
    'Pages with no clicks need a review, not automatic deletion. Confirm what the report measures, then check whether each page still helps a buyer or customer. Keep useful answers, improve repairable gaps, merge pages serving the same task and remove content with no remaining purpose. A smaller archive does not guarantee more search traffic or AI citations.',
    'Las páginas sin clics necesitan una revisión, no una eliminación automática. Confirma qué mide el informe y comprueba si cada página sigue ayudando a compradores o clientes. Conserva respuestas útiles, mejora lo que pueda corregirse, une páginas con la misma función y elimina contenido sin una finalidad vigente. Un archivo menor no garantiza más tráfico ni citas de IA.',
    'Tıklama almayan sayfalar otomatik silme değil, inceleme gerektirir. Raporun neyi ölçtüğünü doğrulayın; sonra her sayfanın alıcıya veya müşteriye hâlâ yardımcı olup olmadığına bakın. Yararlı yanıtları koruyun, düzeltilebilir eksikleri giderin, aynı işi yapan sayfaları birleştirin ve amacı kalmayan içeriği kaldırın. Daha küçük bir arşiv, daha fazla arama trafiği veya yapay zekâ atfı garanti etmez.',
  ),
  sections: [
    {
      id: 'interpret-the-zero',
      title: copy(
        'Find out what “no clicks” actually means',
        'Averigua qué significa realmente «sin clics»',
        '“Tıklama yok” ifadesinin ne anlama geldiğini belirleyin',
      ),
      paragraphs: [
        copy(
          'After a mass publishing campaign, a content lead in the [November 26, 2026 discussion about cleaning up mass-produced posts](https://www.reddit.com/r/SEO/comments/1y5zehx/need_to_delete_about_5_million_posts_after_pseo/) asks whether low-click pages should redirect to the homepage or return 410. An [October 11 pruning discussion](https://www.reddit.com/r/SEO/comments/1x2vxt3/thoughts_on_content_pruning_how_much_to_delete_at/) asks how much to delete at once. These questions expose a decision gap; the replies do not establish a safe deletion quota or recovery timetable.',
          'En un [debate del 26 de noviembre de 2026 sobre la limpieza de publicaciones masivas](https://www.reddit.com/r/SEO/comments/1y5zehx/need_to_delete_about_5_million_posts_after_pseo/), un responsable de contenido pregunta si debe redirigir las páginas con pocos clics al inicio o devolver 410. Un [debate del 11 de octubre sobre depuración de contenido](https://www.reddit.com/r/SEO/comments/1x2vxt3/thoughts_on_content_pruning_how_much_to_delete_at/) pregunta cuánto eliminar de una vez. Estas dudas muestran una decisión pendiente; las respuestas no establecen una cuota segura ni un plazo de recuperación.',
          'Bir içerik sorumlusu, [26 Kasım 2026 tarihli toplu üretilmiş yazıları temizleme tartışmasında](https://www.reddit.com/r/SEO/comments/1y5zehx/need_to_delete_about_5_million_posts_after_pseo/) az tıklanan sayfaları ana sayfaya yönlendirmeyi mi yoksa 410 döndürmeyi mi seçmesi gerektiğini soruyor. [11 Ekim tarihli içerik ayıklama tartışması](https://www.reddit.com/r/SEO/comments/1x2vxt3/thoughts_on_content_pruning_how_much_to_delete_at/) ise tek seferde ne kadar silinebileceğini sorguluyor. Bunlar karar gerektiren sorunlardır; yanıtlar güvenli bir silme kotası veya toparlanma süresi kanıtlamaz.',
        ),
        copy(
          'Name the dataset and period beside the zero. No Google Search clicks is different from no recorded visits or no customer use. Check filters, the preferred URL and whether the page was available during that period. A seasonal guide or a recently published answer needs context before its absence from a report becomes a verdict.',
          'Anota el conjunto de datos y el periodo junto al cero. No tener clics de Google no equivale a no registrar visitas ni a carecer de uso por clientes. Comprueba filtros, URL preferida y disponibilidad durante ese periodo. Una guía estacional o una respuesta reciente necesita contexto antes de convertir su ausencia del informe en un veredicto.',
          'Sıfırın yanına veri kaynağını ve dönemi yazın. Google Arama’dan tıklama gelmemesi, kayıtlı ziyaret veya müşteri kullanımı olmamasıyla aynı şey değildir. Filtreleri, tercih edilen URL’yi ve sayfanın o dönemde yayında olup olmadığını kontrol edin. Mevsimlik bir rehber veya yeni yayımlanan bir yanıt hakkında hüküm vermeden önce bu bağlam gerekir.',
        ),
      ],
    },
    {
      id: 'read-before-scoring',
      title: copy(
        'Give pages with no clicks a reader-value check',
        'Comprueba la utilidad de las páginas sin clics',
        'Tıklama almayan sayfaların okura faydasını kontrol edin',
      ),
      paragraphs: [
        copy(
          'Open each candidate and finish this sentence: “This page helps someone…” Then test that task. A setup guide may help existing customers arriving from support emails. A comparison may contain a useful limitation missing elsewhere. Ask the relevant owner for evidence of use instead of assuming every page must acquire new visitors.',
          'Abre cada página candidata y completa la frase: «Esta página ayuda a alguien a…». Después prueba esa tarea. Una guía de instalación puede ayudar a clientes que llegan desde correos de soporte. Una comparativa puede incluir una limitación útil que no aparece en otro lugar. Pide pruebas de uso al responsable, sin suponer que toda página debe captar visitantes nuevos.',
          'Her adayı açıp şu cümleyi tamamlayın: “Bu sayfa bir kişinin şunu yapmasına yardımcı olur…” Sonra o işi deneyin. Kurulum rehberi, destek e-postalarından gelen mevcut müşterilere yarayabilir. Bir karşılaştırma, başka yerde bulunmayan önemli bir sınırı açıklayabilir. Her sayfanın yeni ziyaretçi getirmesini beklemek yerine ilgili sorumludan kullanım kanıtı isteyin.',
        ),
        copy(
          'Assess the material with [Google’s content self-assessment questions](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) to inspect originality, completeness and trustworthiness. Our [checklist for clear, supported page content](/blog/anatomy-of-a-citable-page) helps turn an identified gap into an edit. Keep a short record for each URL:',
          'Utiliza las [preguntas de autoevaluación de contenido de Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) para revisar originalidad, integridad y fiabilidad. Nuestra [guía de respuestas claras y pruebas de apoyo](/blog/anatomy-of-a-citable-page) ayuda a convertir una carencia en una edición concreta. Guarda un registro breve por URL:',
          'Özgünlüğü, bütünlüğü ve güvenilirliği incelemek için [Google’ın içerik öz değerlendirme sorularını](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) kullanın. [Açık yanıtlar ve destekleyici kanıtlar rehberimiz](/blog/anatomy-of-a-citable-page), bulduğunuz eksiği somut bir düzenlemeye dönüştürmenize yardımcı olur. Her URL için kısa bir kayıt tutun:',
        ),
      ],
      bullets: [
        copy(
          'Purpose: the reader, task and unique information the page supplies.',
          'Finalidad: lector, tarea e información única que aporta la página.',
          'Amaç: okur, yapılacak iş ve sayfanın sunduğu benzersiz bilgi.',
        ),
        copy(
          'Evidence: report dates, relevant incoming links, customer use and any saved AI citations.',
          'Pruebas: fechas del informe, enlaces entrantes relevantes, uso por clientes y citas de IA guardadas.',
          'Kanıt: rapor tarihleri, ilgili gelen bağlantılar, müşteri kullanımı ve kaydedilmiş yapay zekâ atıfları.',
        ),
        copy(
          'Decision: keep, improve, merge or remove, with a reason, destination if needed and accountable owner.',
          'Decisión: conservar, mejorar, unir o eliminar, con motivo, destino si hace falta y responsable.',
          'Karar: koruma, iyileştirme, birleştirme veya kaldırma; gerekçe, gerekiyorsa hedef ve sorumlu kişi.',
        ),
      ],
    },
    {
      id: 'choose-the-content-action',
      title: copy(
        'Choose an action from the content, not the count',
        'Elige la acción según el contenido, no el recuento',
        'Kararı sayıya değil, içeriğe göre verin',
      ),
      paragraphs: [
        copy(
          'In its [guidance on content changes after core updates](https://developers.google.com/search/docs/ranking/core-updates), Google treats deletion as a last resort for content that cannot be salvaged. This supports reviewing the actual material before a bulk cleanup. It does not mean preserving every abandoned page forever.',
          'En su [guía de cambios de contenido tras actualizaciones principales](https://developers.google.com/search/docs/ranking/core-updates), Google plantea la eliminación como último recurso para contenido que no pueda recuperarse. Esto respalda revisar el material antes de una limpieza masiva. No significa conservar para siempre cada página abandonada.',
          'Google, [temel güncellemeler sonrası içerik değişikliği rehberinde](https://developers.google.com/search/docs/ranking/core-updates) silmeyi, kurtarılamayan içerik için son çare olarak ele alır. Bu, toplu temizlikten önce içeriğin kendisini incelemeyi destekler. Terk edilmiş her sayfayı sonsuza kadar tutmak anlamına gelmez.',
        ),
        copy(
          'Stop the process that created the problem too. [Google’s scaled-content policy](https://developers.google.com/search/docs/essentials/spam-policies) concerns ranking manipulation with little user value, regardless of the production method. Replacing deleted posts with another unreviewed batch leaves that editorial problem unresolved.',
          'Detén también el proceso que creó el problema. La [política de Google sobre contenido a gran escala](https://developers.google.com/search/docs/essentials/spam-policies) aborda la manipulación de posiciones con poco valor para el usuario, independientemente del método de producción. Sustituir lo eliminado por otro lote sin revisar deja sin resolver el problema editorial.',
          'Sorunu yaratan süreci de durdurun. [Google’ın ölçekli içerik politikası](https://developers.google.com/search/docs/essentials/spam-policies), üretim yönteminden bağımsız olarak kullanıcıya az değer sunan sıralama manipülasyonuyla ilgilidir. Silinen yazıların yerine incelenmemiş başka bir grup koymak, editoryal sorunu çözmez.',
        ),
      ],
      bullets: [
        copy(
          'Keep: the page still answers a distinct, current need. Improve navigation if the intended readers struggle to find it.',
          'Conserva: la página sigue resolviendo una necesidad distinta y vigente. Mejora la navegación si cuesta encontrarla.',
          'Koruyun: sayfa hâlâ ayrı ve güncel bir ihtiyacı karşılıyor. Hedef okurlar bulmakta zorlanıyorsa gezinmeyi iyileştirin.',
        ),
        copy(
          'Improve: the task matters, but the answer lacks evidence, accuracy or necessary detail. Keep a working URL when its purpose stays the same.',
          'Mejora: la tarea importa, pero faltan pruebas, precisión o detalles necesarios. Mantén una URL que funciona si su finalidad no cambia.',
          'İyileştirin: iş önemli, ancak yanıtta kanıt, doğruluk veya gerekli ayrıntılar eksik. Amaç aynı kalıyorsa çalışan URL’yi koruyun.',
        ),
        copy(
          'Merge: several pages answer the same task and one maintained resource can preserve their useful details. Choose the destination before retiring the old pages.',
          'Une: varias páginas resuelven la misma tarea y un recurso mantenido puede conservar sus detalles útiles. Elige el destino antes de retirar las anteriores.',
          'Birleştirin: birkaç sayfa aynı işi karşılıyor ve bakımı sürdürülen tek kaynak yararlı ayrıntılarını koruyabilir. Eski sayfaları kaldırmadan hedefi seçin.',
        ),
        copy(
          'Remove: the material has no useful remaining purpose and cannot justify repair. Confirm that no customer task or unique evidence disappears with it.',
          'Elimina: el material ya no tiene una finalidad útil ni justifica una reparación. Confirma que no desaparezcan una tarea del cliente o pruebas únicas.',
          'Kaldırın: içeriğin yararlı bir amacı kalmamış ve düzeltme gerekçesi yok. Onunla birlikte bir müşteri işinin veya benzersiz kanıtın kaybolmadığını doğrulayın.',
        ),
      ],
      example: {
        title: copy(
          'Illustrative example: one quiet guide and three repeated posts',
          'Ejemplo ilustrativo: una guía poco visitada y tres artículos repetidos',
          'Örnek senaryo: az ziyaret edilen bir rehber ve üç tekrarlayan yazı',
        ),
        text: copy(
          'A fictional supplier has a setup guide with no Search clicks, but support staff send it to customers. Keep that guide. Three short posts repeat the same setup answer, each omitting a different prerequisite. Combine the useful prerequisites into the maintained guide, check that it satisfies all three reader tasks, then redirect the redundant posts there. This is a proposed decision, not a Citevia result.',
          'Un proveedor ficticio tiene una guía de instalación sin clics de búsqueda que el equipo de soporte envía a clientes. Consérvala. Tres artículos breves repiten la misma respuesta, pero cada uno omite un requisito diferente. Reúne los requisitos útiles en la guía mantenida, comprueba que resuelve las tres tareas y redirige allí los artículos redundantes. Es una decisión propuesta, no un resultado de Citevia.',
          'Kurgusal bir tedarikçinin kurulum rehberi arama tıklaması almıyor, ancak destek ekibi bunu müşterilere gönderiyor. Rehberi koruyun. Üç kısa yazı aynı kurulum yanıtını tekrarlıyor ve her biri farklı bir ön koşulu atlıyor. Yararlı ön koşulları bakımı yapılan rehberde birleştirin, üç okur ihtiyacını da karşıladığını doğrulayın ve gereksizleşen yazıları oraya yönlendirin. Bu önerilen bir karardır, Citevia sonucu değildir.',
        ),
      },
    },
    {
      id: 'preserve-the-reader-destination',
      title: copy(
        'Match each retired URL to an honest destination',
        'Asigna a cada URL retirada un destino adecuado',
        'Kaldırılan her URL için uygun bir hedef belirleyin',
      ),
      paragraphs: [
        copy(
          '[Google’s URL-mapping guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) allows old URLs to redirect to a page that consolidates their content. It warns against sending many unrelated pages to the homepage. Test the replacement against the old page’s promise before approving the redirect. Our [guide to matching broken links with useful destinations](/blog/broken-ai-referral-links) covers the visitor check.',
          '[La guía de Google sobre correspondencias de URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) permite redirigir direcciones antiguas a una página que reúna su contenido. Advierte contra enviar muchas páginas sin relación al inicio. Comprueba que el reemplazo cumple la promesa de la página anterior antes de aprobarlo. Nuestra [guía para conectar enlaces rotos con destinos útiles](/blog/broken-ai-referral-links) explica la prueba del visitante.',
          '[Google’ın URL eşleme rehberi](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), eski URL’lerin içeriklerini birleştiren bir sayfaya yönlendirilmesine izin verir. İlgisiz birçok sayfayı ana sayfaya göndermemeyi önerir. Yönlendirmeyi onaylamadan önce yeni hedefin eski sayfanın vaadini karşılayıp karşılamadığını sınayın. [Bozuk bağlantıları yararlı hedeflerle eşleme rehberimiz](/blog/broken-ai-referral-links) bu ziyaretçi kontrolünü açıklar.',
        ),
        copy(
          'When content is genuinely gone and has no replacement, return an appropriate 404 or 410 response with helpful navigation. [Google’s HTTP-status documentation](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) explains that these responses lead to removal from its index over time. Do not serve an empty “removed” notice with a success status or promise immediate disappearance from every assistant.',
          'Cuando el contenido realmente ha desaparecido y no tiene reemplazo, devuelve una respuesta 404 o 410 adecuada con navegación útil. La [documentación de Google sobre estados HTTP](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) explica que estas respuestas provocan su retirada del índice con el tiempo. No sirvas un aviso vacío de «eliminado» con estado de éxito ni prometas desaparición inmediata de todos los asistentes.',
          'İçerik gerçekten kaldırılmışsa ve yerine geçecek kaynak yoksa yararlı gezinme seçenekleriyle uygun bir 404 veya 410 yanıtı döndürün. [Google’ın HTTP durum belgeleri](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes), bu yanıtların zamanla dizinden kaldırılmaya yol açtığını açıklar. Boş bir “kaldırıldı” bildirimini başarı durumuyla sunmayın veya her asistandan anında kaybolma sözü vermeyin.',
        ),
        copy(
          'If readers still need the page but you intend to exclude it from Google Search, review [Google’s noindex instructions](https://developers.google.com/search/docs/crawling-indexing/block-indexing) separately. Keep the page crawlable so the instruction can be read. An indexing choice does not repair weak content.',
          'Si los lectores aún necesitan la página pero quieres excluirla de Google, revisa por separado las [instrucciones de Google sobre noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Permite el rastreo para que pueda leerse la instrucción. Una decisión de indexación no corrige contenido deficiente.',
          'Okurlar sayfaya hâlâ ihtiyaç duyuyor ancak Google Arama’dan çıkarılmasını istiyorsanız [Google’ın noindex talimatlarını](https://developers.google.com/search/docs/crawling-indexing/block-indexing) ayrıca inceleyin. Talimatın okunabilmesi için sayfa taranabilir kalmalıdır. Dizin kararı, zayıf içeriği düzeltmez.',
        ),
      ],
    },
    {
      id: 'verify-the-retained-answers',
      title: copy(
        'Check the retained answers before measuring recovery',
        'Verifica las respuestas conservadas antes de medir la recuperación',
        'Toparlanmayı ölçmeden korunan yanıtları kontrol edin',
      ),
      paragraphs: [
        copy(
          'Save the old content and URL decisions. Start with a batch small enough to inspect completely. After publication, open every changed address, follow its next step and check the important downloads. Update internal links and the sitemap to the intended current URLs. Stop the next batch if a useful answer disappears or a replacement fails its task.',
          'Guarda el contenido anterior y las decisiones sobre URL. Empieza con un lote que puedas revisar por completo. Tras publicar, abre cada dirección modificada, sigue su siguiente paso y comprueba las descargas importantes. Actualiza enlaces internos y sitemap con las URL vigentes previstas. Detén el siguiente lote si desaparece una respuesta útil o falla un reemplazo.',
          'Eski içeriği ve URL kararlarını saklayın. Tamamını inceleyebileceğiniz küçük bir grupla başlayın. Yayımdan sonra değişen her adresi açın, sonraki adımı izleyin ve önemli indirmeleri kontrol edin. İç bağlantıları ve site haritasını hedeflenen güncel URL’lerle güncelleyin. Yararlı bir yanıt kaybolursa veya yeni hedef işini yapamazsa sonraki grubu durdurun.',
        ),
        copy(
          'For AI search, preserve useful evidence rather than chasing a page-count target. [Google’s AI supporting-link requirements](https://developers.google.com/search/docs/appearance/ai-features) still require indexing and snippet eligibility. Removing a useful source cannot make that URL a better candidate. Record later citations and business outcomes separately; other assistants require their own observations. Citevia’s [content repair planning service](/services/content-creation) can help assign the resulting edits and maintenance owners.',
          'Para la búsqueda con IA, conserva pruebas útiles en vez de perseguir un número de páginas. Los [requisitos de Google para enlaces de apoyo en IA](https://developers.google.com/search/docs/appearance/ai-features) siguen exigiendo indexación y aptitud para mostrar fragmentos. Eliminar una fuente útil no mejora esa URL como candidata. Registra citas posteriores y resultados comerciales por separado; otros asistentes necesitan observaciones propias. El [servicio de planificación y creación de contenido de Citevia](/services/content-creation) puede ayudar a asignar ediciones y responsables de mantenimiento.',
          'Yapay zekâ araması için sayfa sayısı hedeflemek yerine yararlı kanıtları koruyun. [Google’ın yapay zekâ destek bağlantısı koşulları](https://developers.google.com/search/docs/appearance/ai-features) hâlâ dizine eklenme ve arama özeti uygunluğu gerektirir. Yararlı bir kaynağı kaldırmak o URL’yi daha iyi aday yapmaz. Sonraki atıfları ve ticari sonuçları ayrı kaydedin; diğer asistanlar için ayrı gözlemler gerekir. Citevia’nın [içerik planlama ve üretim hizmeti](/services/content-creation), düzenlemeleri ve bakım sorumlularını belirlemeye yardımcı olabilir.',
        ),
      ],
    },
  ],
  faq: {
    title: copy(
      'Questions before removing pages with no clicks',
      'Preguntas antes de eliminar páginas sin clics',
      'Tıklama almayan sayfaları kaldırmadan önce sorular',
    ),
    items: [
      {
        question: copy(
          'How long should I wait before judging a page with no clicks?',
          '¿Cuánto debo esperar antes de valorar una página sin clics?',
          'Tıklanmayan bir sayfayı değerlendirmeden ne kadar beklemeliyim?',
        ),
        answer: copy(
          'There is no universal waiting period in this workflow. Check the publication date, indexing state, seasonal demand and reporting coverage. A newly published guide has different evidence from an unchanged page observed across its relevant season. Decide from a complete enough period and a content review, not a fixed age alone.',
          'Este método no fija un plazo universal. Comprueba fecha de publicación, indexación, demanda estacional y cobertura del informe. Una guía nueva aporta pruebas distintas de una página observada durante su temporada relevante. Decide con un periodo suficiente y una revisión del contenido, no solo por su antigüedad.',
          'Bu yöntemde evrensel bir bekleme süresi yoktur. Yayım tarihini, dizin durumunu, mevsimlik talebi ve rapor kapsamını kontrol edin. Yeni bir rehberin kanıtı, ilgili sezon boyunca gözlemlenmiş değişmemiş bir sayfadan farklıdır. Yalnızca yaşa değil, yeterli döneme ve içerik incelemesine göre karar verin.',
        ),
      },
      {
        question: copy(
          'Should pages targeting the same keyword always be merged?',
          '¿Siempre hay que unir páginas que usan la misma palabra clave?',
          'Aynı anahtar kelimeyi hedefleyen sayfalar her zaman birleşmeli mi?',
        ),
        answer: copy(
          'No. Compare the reader tasks. A purchasing comparison and an installation guide can share terms while answering different needs. Merge when one destination can satisfy the overlapping tasks without losing useful details. Keep distinct resources when combining them would make either task harder.',
          'No. Compara las tareas del lector. Una comparativa de compra y una guía de instalación pueden compartir términos y resolver necesidades distintas. Une cuando un destino pueda cubrir las tareas coincidentes sin perder detalles útiles. Mantén recursos separados si juntarlos dificulta alguna tarea.',
          'Hayır. Okurun işlerini karşılaştırın. Satın alma karşılaştırması ve kurulum rehberi aynı terimleri kullanırken farklı ihtiyaçları karşılayabilir. Tek hedef örtüşen işleri yararlı ayrıntıları kaybetmeden karşılayabiliyorsa birleştirin. Birleştirme işlerden birini zorlaştıracaksa ayrı kaynakları koruyun.',
        ),
      },
      {
        question: copy(
          'Does an AI-written page need deleting just because AI wrote it?',
          '¿Hay que borrar una página solo porque la escribió una IA?',
          'Bir sayfa sırf yapay zekâ yazdığı için silinmeli mi?',
        ),
        answer: copy(
          'No automatic deletion rule follows from the writing tool. Google’s scaled-content policy concerns pages produced mainly to manipulate rankings without helping users, regardless of how they were made. Check accuracy, original value and the reader’s task. Correct salvageable content and remove unsupported claims instead of relying on an authorship label.',
          'La herramienta de escritura no impone una eliminación automática. La política de Google sobre contenido a gran escala aborda páginas creadas principalmente para manipular posiciones sin ayudar al usuario, sin importar cómo se produjeron. Revisa precisión, valor original y tarea del lector. Corrige lo recuperable y elimina afirmaciones sin respaldo, en vez de depender de una etiqueta de autoría.',
          'Yazım aracı otomatik silme kuralı doğurmaz. Google’ın ölçekli içerik politikası, üretim yönteminden bağımsız olarak kullanıcıya yardım etmeden esasen sıralamayı etkilemek için oluşturulan sayfalarla ilgilidir. Doğruluğu, özgün değeri ve okurun işini kontrol edin. Yazar etiketine dayanmak yerine kurtarılabilir içeriği düzeltip dayanaksız iddiaları çıkarın.',
        ),
      },
      {
        question: copy(
          'Can I replace deletion with noindex on every weak page?',
          '¿Puedo sustituir la eliminación por noindex en cada página débil?',
          'Her zayıf sayfayı silmek yerine noindex kullanabilir miyim?',
        ),
        answer: copy(
          'Choose noindex when a page should remain available to readers but stay out of Google Search. It does not improve the content or make it private. Google must be able to crawl the page to see the instruction. A page excluded from Google’s index also fails its indexing requirement for AI supporting links.',
          'Elige noindex cuando la página deba seguir disponible para lectores pero quedar fuera de Google. No mejora el contenido ni lo vuelve privado. Google debe poder rastrearla para ver la instrucción. Una página excluida del índice tampoco cumple el requisito de indexación para enlaces de apoyo en IA de Google.',
          'Sayfa okurlara açık kalmalı ancak Google Arama dışında olmalıysa noindex seçin. Bu, içeriği iyileştirmez veya gizli yapmaz. Google’ın talimatı görebilmesi için sayfayı tarayabilmesi gerekir. Dizinden çıkarılmış sayfa, Google’ın yapay zekâ destek bağlantıları için dizine eklenme koşulunu da karşılamaz.',
        ),
      },
      {
        question: copy(
          'What if an assistant still links to a removed article?',
          '¿Y si un asistente sigue enlazando a un artículo eliminado?',
          'Asistan kaldırılan bir yazıya bağlantı vermeye devam ederse ne yapmalıyım?',
        ),
        answer: copy(
          'Save the answer, date and exact URL, then test the visitor’s route. A justified redirect should reach the complete replacement. An unmatched removed page should return its intended error response with useful navigation. A correct site response is verifiable now; the timing of another system’s update is a separate observation.',
          'Guarda respuesta, fecha y URL exacta; después prueba el recorrido del visitante. Una redirección justificada debe llegar al reemplazo completo. Una página retirada sin equivalente debe devolver el error previsto con navegación útil. Puedes verificar ahora la respuesta del sitio; la actualización de otro sistema es una observación aparte.',
          'Yanıtı, tarihi ve tam URL’yi kaydedip ziyaretçinin yolunu deneyin. Gerekçeli yönlendirme eksiksiz yeni kaynağa ulaşmalıdır. Eşdeğeri bulunmayan kaldırılmış sayfa, yararlı gezinmeyle hedeflenen hata yanıtını döndürmelidir. Sitenin doğru yanıtını şimdi doğrulayabilirsiniz; başka bir sistemin güncellenme zamanı ayrı bir gözlemdir.',
        ),
      },
    ],
  },
  translations,
};

copy(
  `${pagesWithNoClicks.seoTitle} | Citevia`,
  `${translations.es[pagesWithNoClicks.seoTitle]} | Citevia`,
  `${translations.tr[pagesWithNoClicks.seoTitle]} | Citevia`,
);
export const pagesWithNoClicksTranslations = translations;
export const pagesWithNoClicksFragments = fragments;
