import { createArticleCopy } from '../i18n/article-copy.js';
const { copy, translations, fragments } = createArticleCopy();

export const aiInternalLinking = {
  slug: 'ai-internal-linking',
  category: 'CONTENT',
  published: '2026-12-11',
  updated: '2026-12-11',
  relatedService: 'seo',
  focusKeyphrase: 'AI internal linking',
  title: copy(
    'AI internal linking: which suggestions should you approve?',
    'Enlaces internos con IA: ¿qué sugerencias aprobar?',
    'Yapay zekâ ile iç bağlantılar: hangi öneriler onaylanmalı?',
  ),
  seoTitle: copy(
    'AI Internal Linking: A Review Checklist',
    'Enlaces internos con IA: lista de revisión',
    'Yapay Zekâ ile İç Bağlantı Kontrolü',
  ),
  description: copy(
    'Review AI internal linking suggestions before publishing. Check reader intent, destination pages and anchor text, then test a small batch of useful changes.',
    'Revisa los enlaces internos sugeridos por IA. Comprueba la intención del lector, el destino y el texto del enlace antes de publicar un pequeño lote de cambios.',
    'Yapay zekâ ile iç bağlantı önerilerini inceleyin. Okurun amacını, hedefi ve bağlantı metnini kontrol edin; yayımlamadan önce küçük bir değişiklik grubunu deneyin.',
  ),
  takeaway: copy(
    'Use AI internal linking to propose connections between pages, then approve each connection against the reader’s next task. Read both pages, check the exact destination and choose an honest link label. Reject suggestions based only on matching words. A useful link helps someone continue; it does not guarantee a ranking improvement or an AI citation.',
    'Usa la IA para proponer conexiones entre páginas y aprueba cada una según la siguiente tarea del lector. Lee ambas páginas, comprueba el destino exacto y elige un texto de enlace fiel al contenido. Rechaza sugerencias basadas solo en palabras coincidentes. Un enlace útil ayuda a continuar; no garantiza mejores posiciones ni citas en IA.',
    'Sayfalar arasında bağlantı önermek için yapay zekâyı kullanın; her öneriyi okurun sonraki görevine göre onaylayın. İki sayfayı da okuyun, tam hedefi kontrol edin ve içeriği doğru anlatan bağlantı metni seçin. Yalnızca ortak kelimelere dayanan önerileri reddedin. Yararlı bağlantı okurun ilerlemesini sağlar; sıralama artışı veya yapay zekâ atfı garantilemez.',
  ),
  sections: [
    {
      id: 'choose-the-journey',
      title: copy(
        'Start with a missing step in the reader’s journey',
        'Empieza por un paso que le falta al lector',
        'Okurun yolculuğundaki eksik adımla başlayın',
      ),
      paragraphs: [
        copy(
          'A [November 24, 2026 discussion about AI linking suggestions](https://www.reddit.com/r/SEOorganic/comments/1y4hz83/i_found_an_ai_internal_linking_strategy_using/) asks whether automated recommendations create irrelevant links or too many links over time. The practical starting point is one content group you can review, such as installation guides. Identify the question a reader still needs answered after each page.',
          'Un [debate del 24 de noviembre de 2026 sobre sugerencias de enlaces con IA](https://www.reddit.com/r/SEOorganic/comments/1y4hz83/i_found_an_ai_internal_linking_strategy_using/) pregunta si las recomendaciones automáticas generan enlaces irrelevantes o demasiados enlaces con el tiempo. Empieza por un grupo de contenido que puedas revisar, como las guías de instalación. Identifica qué pregunta le queda al lector al terminar cada página.',
          'Bir [24 Kasım 2026 tarihli yapay zekâ bağlantı önerileri tartışması](https://www.reddit.com/r/SEOorganic/comments/1y4hz83/i_found_an_ai_internal_linking_strategy_using/), otomatik önerilerin ilgisiz veya zamanla aşırı sayıda bağlantı oluşturup oluşturmadığını soruyor. Kurulum rehberleri gibi inceleyebileceğiniz bir içerik grubuyla başlayın. Her sayfadan sonra okurun hangi sorusunun yanıtsız kaldığını belirleyin.',
        ),
        copy(
          'Build an inventory with the live URL, audience, main task, language and existing links. Read the destination’s content rather than relying on its title. A page with no incoming internal links is a review candidate, not an instruction to link from every article. If several destinations answer the same question, use our [guide to keeping or merging overlapping pages](/blog/pages-with-no-clicks) before distributing new links.',
          'Crea un inventario con la URL pública, audiencia, tarea principal, idioma y enlaces existentes. Lee el contenido de destino en lugar de guiarte solo por el título. Una página sin enlaces internos entrantes merece revisión, pero no enlaces desde todos los artículos. Si varios destinos responden a la misma pregunta, consulta nuestra [guía para conservar o fusionar páginas solapadas](/blog/pages-with-no-clicks) antes de añadir enlaces.',
          'Canlı URL, hedef kitle, temel görev, dil ve mevcut bağlantıları içeren bir envanter hazırlayın. Yalnızca başlığa güvenmek yerine hedef içeriği okuyun. Gelen iç bağlantısı olmayan sayfa incelenmeye adaydır; her yazıdan bağlantı verilmesi gereken sayfa değildir. Birden fazla hedef aynı soruyu yanıtlıyorsa yeni bağlantılar eklemeden önce [örtüşen sayfaları koruma veya birleştirme rehberimizi](/blog/pages-with-no-clicks) kullanın.',
        ),
      ],
    },
    {
      id: 'review-suggestions',
      title: copy(
        'Give AI internal linking suggestions an evidence record',
        'Exige pruebas para los enlaces internos sugeridos por IA',
        'Yapay zekâ ile iç bağlantı önerilerini kanıtla değerlendirin',
      ),
      paragraphs: [
        copy(
          'Supply the approved page inventory and relevant passages to the tool. Ask it to use only listed URLs and to return “no suitable destination” when necessary. Request the source sentence, proposed anchor, target URL and the exact target passage that answers the next question. This makes a suggestion reviewable; it does not make it correct.',
          'Proporciona a la herramienta el inventario aprobado y los pasajes pertinentes. Pide que use solo las URL incluidas y que responda “sin destino adecuado” cuando corresponda. Solicita la frase de origen, el texto del enlace, la URL de destino y el pasaje exacto que responde a la siguiente pregunta. Así podrás revisar la sugerencia, pero eso no la hace correcta.',
          'Araca onaylı sayfa envanterini ve ilgili bölümleri verin. Yalnızca listedeki URL’leri kullanmasını ve gerektiğinde “uygun hedef yok” demesini isteyin. Kaynak cümleyi, önerilen bağlantı metnini, hedef URL’yi ve sonraki soruyu yanıtlayan hedef bölümünü talep edin. Bu kayıt öneriyi incelenebilir kılar; doğru olduğunu kanıtlamaz.',
        ),
      ],
      bullets: [
        copy(
          'Approve: the destination resolves a relevant next question and the surrounding sentence remains accurate.',
          'Aprueba: el destino resuelve una siguiente pregunta pertinente y la frase que lo rodea sigue siendo correcta.',
          'Onaylayın: hedef, ilgili bir sonraki soruyu yanıtlıyor ve çevresindeki cümle doğruluğunu koruyor.',
        ),
        copy(
          'Revise: the destination is useful, but the anchor exaggerates its scope or the link interrupts the explanation.',
          'Revisa: el destino es útil, pero el texto del enlace exagera su alcance o interrumpe la explicación.',
          'Düzeltin: hedef yararlı, ancak bağlantı metni kapsamı abartıyor veya bağlantı açıklamayı bölüyor.',
        ),
        copy(
          'Reject: the URL is invented, the page concerns another product or market, or the link adds no useful next step.',
          'Rechaza: la URL es inventada, la página trata de otro producto o mercado, o el enlace no aporta un paso útil.',
          'Reddedin: URL uydurulmuş, sayfa başka bir ürün veya pazarla ilgili ya da bağlantı yararlı bir sonraki adım sunmuyor.',
        ),
      ],
    },
    {
      id: 'write-the-anchor',
      title: copy(
        'Make the anchor describe what the click delivers',
        'Haz que el texto del enlace describa su destino',
        'Bağlantı metni, tıklayınca ne bulunacağını anlatsın',
      ),
      paragraphs: [
        copy(
          '[W3C’s explanation of link purpose](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) emphasizes understanding a link from its text or context. “Check supported terminals” gives a clearer expectation than “learn more.” Use the destination’s actual scope, and preserve the sentence’s meaning when removing the link formatting.',
          '[La explicación del W3C sobre el propósito de los enlaces](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) destaca que debe entenderse por el texto o el contexto. “Consulta los terminales compatibles” da una expectativa más clara que “más información”. Respeta el alcance real del destino y conserva el sentido de la frase al quitar el formato de enlace.',
          '[W3C’nin bağlantı amacı açıklaması](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html), amacın metin veya bağlamdan anlaşılmasını vurgular. “Desteklenen terminalleri kontrol edin”, “daha fazla bilgi” ifadesinden daha açık bir beklenti oluşturur. Hedefin gerçek kapsamını anlatın; bağlantı biçimini kaldırdığınızda da cümlenin anlamı korunsun.',
        ),
        copy(
          'Do not force the same commercial phrase into every source paragraph. A definition, comparison and setup guide offer different next steps. If the link needs a new sentence, add it only when that sentence improves the explanation. Our [citable-page writing checklist](/blog/anatomy-of-a-citable-page) helps keep the answer complete on the current page.',
          'No fuerces la misma frase comercial en todos los párrafos de origen. Una definición, una comparación y una guía de configuración ofrecen pasos distintos. Si el enlace necesita una frase nueva, añádela solo cuando mejore la explicación. Nuestra [lista para redactar páginas citables](/blog/anatomy-of-a-citable-page) ayuda a mantener una respuesta completa en la página actual.',
          'Aynı ticari ifadeyi her kaynak paragrafına zorla eklemeyin. Tanım, karşılaştırma ve kurulum rehberi farklı sonraki adımlar sunar. Bağlantı için yeni cümle gerekiyorsa yalnızca açıklamayı iyileştirdiğinde ekleyin. [Atıf yapılabilir sayfa yazım kontrol listemiz](/blog/anatomy-of-a-citable-page), mevcut sayfadaki yanıtın bütünlüğünü korumaya yardımcı olur.',
        ),
      ],
      example: {
        title: copy(
          'Illustrative example: a compatibility question',
          'Ejemplo ilustrativo: una duda sobre compatibilidad',
          'Temsili örnek: uyumluluk sorusu',
        ),
        text: copy(
          'A fictional supplier’s installation guide mentions older payment terminals. AI proposes linking “all supported terminals” to a sales page that lists only new models. Reject that pairing. The maintained compatibility guide includes older models and adapter conditions, so link to it with “terminal and adapter compatibility.” If no such guide exists, record the content gap instead of inventing a URL. This is an editorial example, not a Citevia client result.',
          'La guía de instalación de un proveedor ficticio menciona terminales de pago antiguos. La IA propone enlazar “todos los terminales compatibles” a una página comercial que solo enumera modelos nuevos. Rechaza esa combinación. La guía de compatibilidad actualizada incluye modelos antiguos y condiciones de adaptadores: enlázala con “compatibilidad de terminales y adaptadores”. Si no existe, registra la carencia de contenido sin inventar una URL. Es un ejemplo editorial, no un resultado de un cliente de Citevia.',
          'Hayalî bir tedarikçinin kurulum rehberi eski ödeme terminallerinden söz ediyor. Yapay zekâ, “desteklenen tüm terminaller” ifadesini yalnızca yeni modelleri listeleyen satış sayfasına bağlamayı öneriyor. Bu eşleştirmeyi reddedin. Güncel uyumluluk rehberi eski modelleri ve adaptör koşullarını içeriyorsa “terminal ve adaptör uyumluluğu” metniyle ona bağlayın. Böyle bir rehber yoksa URL uydurmak yerine içerik eksiğini kaydedin. Bu, editoryal bir örnektir; Citevia müşteri sonucu değildir.',
        ),
      },
    },
    {
      id: 'test-the-change',
      title: copy(
        'Test a small batch on the published pages',
        'Prueba un pequeño lote en las páginas publicadas',
        'Küçük bir değişiklik grubunu yayımlanan sayfalarda deneyin',
      ),
      paragraphs: [
        copy(
          'Save the original text and an approved change list before publishing. For each changed page, follow the link on mobile and with a keyboard. Check that the final URL, heading, language and relevant passage match the promise. If a fragment is used, verify it lands on the intended section. Keep a record of rejected suggestions so the next run does not keep proposing them.',
          'Guarda el texto original y la lista de cambios aprobados antes de publicar. En cada página modificada, sigue el enlace en móvil y con teclado. Comprueba que la URL final, el encabezado, el idioma y el pasaje pertinente cumplen lo prometido. Si usas un fragmento, verifica que llega a la sección correcta. Conserva las sugerencias rechazadas para evitar que reaparezcan en cada revisión.',
          'Yayımlamadan önce özgün metni ve onaylı değişiklik listesini saklayın. Değişen her sayfada bağlantıyı mobilde ve klavyeyle açın. Son URL, başlık, dil ve ilgili bölümün vaat edilenle eşleştiğini kontrol edin. Bölüm bağlantısı kullanılıyorsa doğru yere ulaştığını doğrulayın. Reddedilen önerileri kaydedin; sonraki çalışmada tekrar önerilmesinler.',
        ),
        copy(
          'Ask the technical owner to confirm the rendered link is an HTML a element with an href, following [Google’s link implementation guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable). Google also recommends relevant internal links and says there is no magical ideal count. A link quota is therefore a poor acceptance test; a working, useful route is a better one.',
          'Pide al responsable técnico que confirme que el enlace renderizado es un elemento HTML a con href, siguiendo la [guía de Google sobre enlaces rastreables](https://developers.google.com/search/docs/crawling-indexing/links-crawlable). Google también recomienda enlaces internos pertinentes y dice que no existe una cantidad ideal mágica. Una cuota de enlaces es una mala prueba de aceptación; una ruta útil que funciona es mejor.',
          'Teknik sorumludan, [Google’ın taranabilir bağlantı rehberine](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) göre bağlantının href içeren bir HTML a öğesi olduğunu doğrulamasını isteyin. Google ayrıca ilgili iç bağlantılar önerir ve sihirli bir ideal sayı olmadığını belirtir. Bu nedenle bağlantı kotası zayıf bir kabul ölçütüdür; çalışan ve yararlı bir yol daha iyi ölçüttür.',
        ),
      ],
    },
    {
      id: 'review-outcomes',
      title: copy(
        'Separate a better route from an AI visibility claim',
        'Separa una ruta mejor de una afirmación de visibilidad en IA',
        'İyileşen gezinme yolunu yapay zekâ görünürlüğünden ayırın',
      ),
      paragraphs: [
        copy(
          '[Google’s generative-search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) keeps established SEO practices relevant. That does not establish that adding one internal link makes an assistant cite its destination. Treat a possible visibility improvement as a hypothesis. Record the changed URLs and date, then compare consistent observations without claiming the edit caused every later movement.',
          '[La guía de Google sobre búsqueda generativa](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) mantiene la relevancia de las prácticas SEO habituales. Eso no demuestra que añadir un enlace interno haga que un asistente cite su destino. Trata una posible mejora de visibilidad como hipótesis. Registra las URL modificadas y la fecha, y compara observaciones coherentes sin atribuir cada cambio posterior a la edición.',
          '[Google’ın üretken arama rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), yerleşik SEO uygulamalarının önemini koruduğunu açıklar. Bu, bir iç bağlantı eklemenin asistanın hedefe atıf yapmasını sağlayacağını göstermez. Olası görünürlük artışını hipotez olarak ele alın. Değişen URL’leri ve tarihi kaydedin; sonraki her hareketi düzenlemeye bağlamadan tutarlı gözlemleri karşılaştırın.',
        ),
        copy(
          'Close the editing task when readers can reach the right answer and the published links pass review. Revisit the group when a destination moves, its scope changes or a new guide answers a missing question. Citevia’s [SEO service for site structure and discovery](/services/seo) can help organize that review. Expand the work only as fast as someone can maintain the connections.',
          'Cierra la tarea cuando los lectores lleguen a la respuesta correcta y los enlaces publicados pasen la revisión. Revisa el grupo cuando un destino se mueva, cambie su alcance o una guía nueva cubra una pregunta pendiente. El [servicio SEO de Citevia para estructura y descubrimiento](/services/seo) puede ayudar a organizarlo. Amplía el trabajo al ritmo que permita mantener las conexiones.',
          'Okurlar doğru yanıta ulaşabildiğinde ve yayımlanan bağlantılar incelemeden geçtiğinde düzenleme işini kapatın. Hedef taşındığında, kapsamı değiştiğinde veya yeni rehber eksik soruyu yanıtladığında grubu yeniden inceleyin. Citevia’nın [site yapısı ve keşif için SEO hizmeti](/services/seo) bu incelemeyi düzenlemeye yardımcı olabilir. Çalışmayı, bağlantıları güncel tutabileceğiniz hızda genişletin.',
        ),
      ],
    },
  ],
  faq: {
    title: copy(
      'Questions before adding suggested internal links',
      'Preguntas antes de añadir enlaces internos sugeridos',
      'Önerilen iç bağlantıları eklemeden önce sorular',
    ),
    items: [
      {
        question: copy(
          'Can I give the tool only page titles?',
          '¿Puedo dar a la herramienta solo los títulos?',
          'Araca yalnızca sayfa başlıklarını verebilir miyim?',
        ),
        answer: copy(
          'Titles can help shortlist candidates, but they do not establish what a page actually answers. Supply current passages and verified URLs, then read the proposed destination before approval. Otherwise, a similar title can hide a different product, audience or version.',
          'Los títulos sirven para preseleccionar candidatos, pero no demuestran qué responde una página. Aporta pasajes actuales y URL verificadas, y lee el destino propuesto antes de aprobarlo. Un título parecido puede ocultar un producto, audiencia o versión distintos.',
          'Başlıklar adayları daraltabilir, ancak sayfanın gerçekte neyi yanıtladığını göstermez. Güncel bölümler ve doğrulanmış URL’ler sağlayın; onaydan önce hedefi okuyun. Benzer başlık, farklı ürün, kitle veya sürümü gizleyebilir.',
        ),
      },
      {
        question: copy(
          'Must every link have a matching link back?',
          '¿Cada enlace necesita otro de vuelta?',
          'Her bağlantının karşılığında geri bağlantı gerekir mi?',
        ),
        answer: copy(
          'Decide each direction separately. A setup guide may need a compatibility reference, while that reference may have no reason to send readers to every setup article. Add a return link when it supports a useful next task, not merely to make the connections symmetrical.',
          'Decide cada dirección por separado. Una guía de configuración puede necesitar una referencia de compatibilidad, sin que esta deba enlazar todos los artículos de configuración. Añade un enlace de vuelta cuando facilite una siguiente tarea útil, no solo para crear conexiones simétricas.',
          'Her yönü ayrı değerlendirin. Kurulum rehberi uyumluluk kaynağına ihtiyaç duyabilir; o kaynağın her kurulum yazısına bağlantı vermesi gerekmeyebilir. Geri bağlantıyı simetri için değil, yararlı bir sonraki görevi desteklediğinde ekleyin.',
        ),
      },
      {
        question: copy(
          'Should I link every repeated keyword?',
          '¿Debo enlazar cada palabra clave repetida?',
          'Tekrarlanan her anahtar kelimeye bağlantı eklemeli miyim?',
        ),
        answer: copy(
          'Review the reading experience instead. One well-placed link may resolve the need. Repeating it can distract from the explanation, especially on mobile. Add another occurrence when readers genuinely need the route again in a separate context; do not use repetition as a quota.',
          'Revisa la experiencia de lectura. Un enlace bien situado puede resolver la necesidad. Repetirlo puede distraer de la explicación, sobre todo en móvil. Añade otra aparición cuando el lector necesite de nuevo esa ruta en un contexto distinto; no uses la repetición como cuota.',
          'Okuma deneyimini değerlendirin. İyi yerleştirilmiş tek bağlantı ihtiyacı karşılayabilir. Tekrarı özellikle mobilde açıklamadan uzaklaştırabilir. Ayrı bir bağlamda okur aynı yola yeniden ihtiyaç duyuyorsa başka bağlantı ekleyin; tekrarı kota olarak kullanmayın.',
        ),
      },
      {
        question: copy(
          'Can a sitemap replace these contextual links?',
          '¿Un sitemap sustituye estos enlaces contextuales?',
          'Site haritası bu bağlamsal bağlantıların yerini alır mı?',
        ),
        answer: copy(
          'A sitemap and an in-page link serve different reading needs. The sitemap lists URLs; the link helps someone continue from the sentence they are reading. Keep the site inventory accurate, and add contextual navigation where the destination helps with the current task.',
          'Un sitemap y un enlace dentro de una página atienden necesidades distintas. El sitemap enumera URL; el enlace ayuda a continuar desde la frase que se está leyendo. Mantén el inventario actualizado y añade navegación contextual cuando el destino ayude con la tarea actual.',
          'Site haritası ve sayfa içindeki bağlantı farklı okuma ihtiyaçlarına hizmet eder. Harita URL’leri listeler; bağlantı ise okunan cümleden devam etmeyi sağlar. Site envanterini güncel tutun ve hedef mevcut göreve yardımcı olduğunda bağlamsal gezinme ekleyin.',
        ),
      },
      {
        question: copy(
          'Do we need a live integration to get useful suggestions?',
          '¿Necesitamos una integración en directo para obtener sugerencias útiles?',
          'Yararlı öneriler için canlı entegrasyon gerekir mi?',
        ),
        answer: copy(
          'A dated export of current URLs and relevant text can support the editorial review described here. A live connection may reduce collection work, but it cannot replace checking the suggestion. Keep access limited to the task, and separate permission to read content from permission to publish changes.',
          'Una exportación fechada de URL actuales y texto pertinente permite la revisión editorial descrita aquí. Una conexión en directo puede reducir la recopilación, pero no sustituye la comprobación de la sugerencia. Limita el acceso a la tarea y separa el permiso de lectura del permiso para publicar cambios.',
          'Güncel URL’lerin ve ilgili metnin tarihli dışa aktarımı, burada anlatılan editoryal incelemeyi destekleyebilir. Canlı bağlantı veri toplama işini azaltabilir, ancak öneriyi kontrol etmenin yerini tutmaz. Erişimi görevle sınırlayın; içerik okuma iznini değişiklik yayımlama izninden ayırın.',
        ),
      },
    ],
  },
};
aiInternalLinking.translations = translations;
copy(
  `${aiInternalLinking.seoTitle} | Citevia`,
  `${translations.es[aiInternalLinking.seoTitle]} | Citevia`,
  `${translations.tr[aiInternalLinking.seoTitle]} | Citevia`,
);
export const internalLinkingTranslations = translations;
export const internalLinkingFragments = fragments;
