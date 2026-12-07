import { createArticleCopy } from '../i18n/article-copy.js';

const { copy, translations, fragments } = createArticleCopy();

export const geoPlaybook = {
  slug: '30-day-geo-playbook',
  category: 'STRATEGY',
  published: '2026-12-07',
  updated: '2026-12-07',
  relatedService: 'geo-strategy',
  title: copy(
    'The 30-day GEO playbook',
    'Guía práctica de GEO en 30 días',
    '30 günlük GEO rehberi',
  ),
  seoTitle: copy(
    '30-Day GEO Playbook and AI Visibility Tracker',
    'Guía GEO de 30 días y registro de visibilidad en IA',
    '30 Günlük GEO Rehberi ve Yapay Zekâ Takip Tablosu',
  ),
  focusKeyphrase: '30-day GEO playbook',
  description: copy(
    'Run a 30-day GEO sprint. Find buyer questions, audit ChatGPT and other AI answers, improve priority pages, and measure mentions and citations with a free tracker.',
    'Pon en marcha un plan GEO de 30 días. Reúne preguntas de compradores, revisa respuestas de IA, mejora páginas prioritarias y mide menciones y citas con un registro gratuito.',
    '30 günlük GEO planıyla alıcı sorularını derleyin, yapay zekâ yanıtlarını denetleyin, öncelikli sayfaları iyileştirin ve ücretsiz tabloyla anılmaları ve atıfları ölçün.',
  ),
  takeaway: copy(
    'When buyers ask ChatGPT, Gemini, Perplexity or Google AI Mode to compare products in your category, does the answer name your brand? Which sources support it, and are the details right? Generative engine optimization (GEO) is the work of improving how your business is discovered and represented in AI-generated answers. Start with one product, one audience and one market. In 30 days you can measure where you appear, improve a few pages buyers need and repeat the same checks.',
    'Cuando los compradores piden a ChatGPT, Gemini, Perplexity o el Modo IA de Google que comparen productos de tu categoría, ¿la respuesta nombra tu marca? ¿Qué fuentes la respaldan y son correctos los datos? La optimización para motores generativos (GEO) busca mejorar cómo se descubre y se describe tu empresa en las respuestas generadas por IA. Empieza con un producto, una audiencia y un mercado. En 30 días puedes medir dónde apareces, mejorar algunas páginas que tus compradores necesitan y repetir las comprobaciones.',
    'Alıcılar ChatGPT, Gemini, Perplexity veya Google AI Mode’dan kategorinizdeki ürünleri karşılaştırmasını istediğinde yanıt markanızın adını veriyor mu? Yanıtı hangi kaynaklar destekliyor ve ayrıntılar doğru mu? Üretken motor optimizasyonu (GEO), işletmenizin yapay zekâ yanıtlarında nasıl keşfedildiğini ve nasıl anlatıldığını iyileştirme çalışmasıdır. Bir ürün, bir kitle ve bir pazarla başlayın. 30 günde nerede göründüğünüzü ölçebilir, alıcıların ihtiyaç duyduğu birkaç sayfayı iyileştirebilir ve aynı kontrolleri tekrarlayabilirsiniz.',
  ),
  sections: [
    {
      id: 'build-your-baseline',
      title: copy(
        'Days 1–7 · Build your baseline',
        'Días 1–7 · Establece el punto de partida',
        '1–7. günler · Başlangıç ölçümünü yapın',
      ),
      paragraphs: [
        copy(
          'Pull 15 real buyer questions from sales calls, support tickets, customer interviews and search data. Write them the way a buyer would ask. Pick five questions about discovering options, five about comparing them and five about verifying a claim or requirement. Our [buyer prompt guide](/blog/high-intent-prompt-intelligence) shows how to prioritize them.',
          'Reúne 15 preguntas reales de llamadas comerciales, consultas de soporte, entrevistas con clientes y datos de búsqueda. Escríbelas como las formularía un comprador. Elige cinco para descubrir opciones, cinco para compararlas y cinco para verificar una afirmación o un requisito. Nuestra [guía de preguntas de compradores](/blog/high-intent-prompt-intelligence) explica cómo priorizarlas.',
          'Satış görüşmelerinden, destek taleplerinden, müşteri görüşmelerinden ve arama verilerinden 15 gerçek alıcı sorusu çıkarın. Bunları alıcıların soracağı şekilde yazın. Seçenekleri keşfetmek için beş, karşılaştırmak için beş, bir iddiayı veya gereksinimi doğrulamak için beş soru seçin. [Alıcı soruları rehberimiz](/blog/high-intent-prompt-intelligence) bunları nasıl önceliklendireceğinizi gösterir.',
        ),
        copy(
          'Use unbranded discovery and comparison prompts to check whether the answer names you without a cue. Use branded prompts to verify the facts. Choose two or three AI search surfaces your buyers use. Start fresh conversations and record the prompt wording, locale, date, and search mode. Repeat the highest-priority prompts on a second day to see how much the answers vary.',
          'Usa preguntas de descubrimiento y comparación sin marcas para comprobar si la respuesta te menciona espontáneamente. Incluye la marca en las preguntas de verificación. Elige dos o tres plataformas de búsqueda con IA que usen tus compradores. Abre conversaciones nuevas y registra la pregunta exacta, la configuración regional, la fecha y el modo de búsqueda. Repite otro día las preguntas prioritarias para ver cuánto varían las respuestas.',
          'Yanıtın markanızı kendiliğinden anıp anmadığını görmek için keşif ve karşılaştırma sorularında marka adı kullanmayın. Bilgileri doğrulamak için marka adını içeren sorular sorun. Alıcılarınızın kullandığı iki veya üç yapay zekâ arama hizmetini seçin. Yeni konuşmalar açın ve sorunun tam metnini, bölge ayarını, tarihi ve arama modunu kaydedin. Yanıtların ne kadar değiştiğini görmek için öncelikli soruları başka bir gün tekrarlayın.',
        ),
        copy(
          'Open each citation and check which claim it supports. Record brand names, recommendations and owned-domain links in separate fields. Save the answer or a screenshot and mark failed runs separately. Use the [filled example tracker CSV](/resources/30-day-geo-tracker.csv) as a starting point for your own spreadsheet.',
          'Abre cada fuente citada y comprueba qué afirmación respalda. Registra en campos separados las marcas mencionadas, las recomendaciones y los enlaces a tu dominio. Guarda la respuesta o una captura y marca aparte las ejecuciones fallidas. Usa el [CSV de ejemplo completado](/resources/30-day-geo-tracker.csv) para crear tu propia hoja de cálculo.',
          'Her atfın bağlantısını açın ve hangi iddiayı desteklediğine bakın. Anılan markaları, önerileri ve kendi alan adınıza verilen bağlantıları ayrı alanlara yazın. Yanıtı veya ekran görüntüsünü kaydedin ve başarısız denemeleri ayrı işaretleyin. Kendi tablonuzu hazırlamak için [doldurulmuş örnek CSV dosyasını](/resources/30-day-geo-tracker.csv) kullanın.',
        ),
      ],
      example: {
        title: copy(
          'Fields to copy into your tracker',
          'Campos para copiar en el registro',
          'Takip tablonuza kopyalayabileceğiniz alanlar',
        ),
        text: copy(
          'Phase | Date | Platform | Locale | Search mode | Prompt ID | Buyer intent | Exact prompt | Run status | Brand named? | Recommended? | Brand details accurate? | Owned-domain citation? | Exact cited URLs | Source supports claim? | Competitors named | Answer or evidence reference',
          'Fase | Fecha | Plataforma | Configuración regional | Modo de búsqueda | ID de pregunta | Intención de compra | Pregunta exacta | Estado de ejecución | ¿Menciona la marca? | ¿La recomienda? | ¿Son correctos los datos de marca? | ¿Cita el dominio propio? | URL exactas citadas | ¿La fuente respalda la afirmación? | Competidores mencionados | Respuesta o referencia de evidencia',
          'Aşama | Tarih | Platform | Bölge ayarı | Arama modu | Soru kimliği | Alıcı niyeti | Sorunun tam metni | Deneme durumu | Marka anıldı mı? | Önerildi mi? | Marka bilgileri doğru mu? | Kendi alan adınıza atıf var mı? | Atıf verilen tam URL’ler | Kaynak iddiayı destekliyor mu? | Anılan rakipler | Yanıt veya kanıt referansı',
        ),
      },
    },
    {
      id: 'fix-priority-pages',
      title: copy(
        'Days 8–14 · Fix two pages with the clearest gaps',
        'Días 8–14 · Corrige las dos páginas con carencias más claras',
        '8–14. günler · Eksikleri en belirgin iki sayfayı iyileştirin',
      ),
      paragraphs: [
        copy(
          'Pick two buyer questions with clear purchase intent and evidence you can publish. Match each to the best existing page. When several pages overlap, choose the main reference and check internal links and canonical signals. Create a page when your site lacks a good answer.',
          'Elige dos preguntas con clara intención de compra y pruebas que puedas publicar. Asigna cada pregunta a la página existente más adecuada. Si varias páginas se solapan, elige la referencia principal y revisa los enlaces internos y las señales de canonicalización. Crea una página si tu sitio carece de una buena respuesta.',
          'Satın alma niyeti açık olan ve yayımlayabileceğiniz kanıtlara dayanan iki soru seçin. Soruları mevcut en uygun sayfalarla eşleştirin. Birkaç sayfa aynı konuyu işliyorsa ana kaynağı belirleyin ve site içi bağlantılarla kanonik URL sinyallerini kontrol edin. Sitenizde iyi bir yanıt yoksa yeni bir sayfa oluşturun.',
        ),
        copy(
          'Check that each page opens publicly, returns HTTP 200 and presents the key information without a login. Use Search Console’s URL Inspection tool to review indexing. Check whether page directives such as nosnippet are intentional. OpenAI uses OAI-SearchBot for ChatGPT search and GPTBot for potential model training. The settings are independent. Google’s generative search features use core Search systems. Review the [Google AI search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) for Search requirements and the [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) before changing ChatGPT search access.',
          'Comprueba que cada página se abre públicamente, devuelve HTTP 200 y muestra la información clave sin iniciar sesión. Revisa la indexación con la herramienta de inspección de URL de Search Console. Comprueba si las directivas de página como nosnippet son intencionadas. OpenAI usa OAI-SearchBot para la búsqueda de ChatGPT y GPTBot para contenido que podría utilizarse para entrenar modelos. Los ajustes son independientes. Las funciones de búsqueda generativa de Google usan sus sistemas principales de búsqueda. Consulta la [guía de búsqueda con IA de Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) para revisar los requisitos de Búsqueda y la [documentación de rastreadores de OpenAI](https://developers.openai.com/api/docs/bots) antes de cambiar el acceso a la búsqueda de ChatGPT.',
          'Her sayfanın herkese açık olduğunu, HTTP 200 döndürdüğünü ve önemli bilgileri oturum açmadan gösterdiğini kontrol edin. Dizine eklenme durumunu Search Console’un URL Denetleme aracıyla inceleyin. Nosnippet gibi sayfa yönergelerinin bilinçli olarak ayarlanıp ayarlanmadığını kontrol edin. OpenAI, ChatGPT aramasında OAI-SearchBot’u, model eğitiminde kullanılabilecek içerikler için ise GPTBot’u kullanır. Bu ayarlar birbirinden bağımsızdır. Google’ın üretken arama özellikleri, Arama’nın temel sistemlerini kullanır. [Google yapay zekâ araması rehberine](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) Arama gereksinimleri için, [OpenAI tarayıcı belgelerine](https://developers.openai.com/api/docs/bots) ise ChatGPT arama erişimini değiştirmeden önce bakın.',
        ),
        copy(
          'Put the direct answer first, then add prerequisites, supported plans or regions, limitations and a concrete example where they matter. Back claims with dated documentation, a reproducible test or a customer result you have permission to publish. Link from related pages people already use. Review the draft against the [citable page checklist](/blog/anatomy-of-a-citable-page) before publishing the update.',
          'Da primero la respuesta directa y añade, cuando proceda, requisitos, planes o regiones compatibles, limitaciones y un ejemplo concreto. Respalda las afirmaciones con documentación fechada, una prueba reproducible o un resultado de cliente autorizado para publicación. Enlaza la página desde recursos relacionados que tu público ya use. Revisa el borrador con la [lista de comprobación de páginas citables](/blog/anatomy-of-a-citable-page) antes de publicar la actualización.',
          'Önce doğrudan yanıtı verin. Gerektiğinde ön koşulları, desteklenen paket veya bölgeleri, sınırlamaları ve somut bir örneği ekleyin. İddiaları tarihli belgelerle, tekrarlanabilir bir testle veya yayımlama izni aldığınız bir müşteri sonucuyla destekleyin. Kullanıcıların zaten yararlandığı ilgili sayfalardan bağlantı verin. Taslağı [atıf yapılabilir sayfa kontrol listesiyle](/blog/anatomy-of-a-citable-page) yayından önce gözden geçirin.',
        ),
      ],
      example: {
        title: copy(
          'Fields to copy into your page brief',
          'Campos para copiar en el encargo de página',
          'Sayfa planınıza kopyalayabileceğiniz alanlar',
        ),
        text: copy(
          'Buyer question | Page to fix | Direct answer | Proof | Prerequisite or limitation | Related internal links | Action | Owner | Review date',
          'Pregunta del comprador | Página que mejorar | Respuesta directa | Prueba | Requisito o limitación | Enlaces internos pertinentes | Acción | Responsable | Fecha de revisión',
          'Alıcı sorusu | İyileştirilecek sayfa | Doğrudan yanıt | Kanıt | Ön koşul veya sınırlama | İlgili site içi bağlantılar | İşlem | Sorumlu | İnceleme tarihi',
        ),
      },
    },
    {
      id: 'publish-evidence',
      title: copy(
        'Days 15–21 · Publish evidence buyers can use',
        'Días 15–21 · Publica pruebas útiles para los compradores',
        '15–21. günler · Alıcıların kullanabileceği kanıtları yayımlayın',
      ),
      paragraphs: [
        copy(
          'Open the pages that repeatedly appear for your priority questions. Identify a buying decision they leave unresolved. Publish one resource that fills the gap, such as a compatibility matrix, a tested comparison, an annotated workflow or an original benchmark. State what you tested, how and when you checked it, and where the evidence comes from.',
          'Abre las páginas que aparecen repetidamente en las respuestas a tus preguntas prioritarias. Identifica una decisión de compra que dejen pendiente. Publica un recurso que cubra esa carencia, como una matriz de compatibilidad, una comparación probada, un flujo de trabajo comentado o un estudio comparativo original. Indica qué probaste, cómo y cuándo lo comprobaste y de dónde proceden las pruebas.',
          'Öncelikli sorularınızın yanıtlarında tekrar tekrar görünen sayfaları açın. Hangi satın alma kararına yeterli yanıt vermediklerini belirleyin. Bu açığı kapatan bir kaynak yayımlayın. Örneğin bir uyumluluk tablosu, test edilmiş karşılaştırma, açıklamalı iş akışı veya özgün kıyaslama hazırlayın. Neyi test ettiğinizi, nasıl ve ne zaman kontrol ettiğinizi ve kanıtın nereden geldiğini belirtin.',
        ),
        copy(
          'Link to underlying documentation or data you can share. Request a factual update when a partner directory, product listing or customer story contains outdated information about your brand. Share the new resource with partners when it answers questions their audience is already asking.',
          'Enlaza la documentación o los datos de base que puedas compartir. Solicita una actualización factual si un directorio de socios, una ficha de producto o un caso de cliente contiene datos obsoletos sobre tu marca. Comparte el recurso con colaboradores si responde preguntas que su público ya se plantea.',
          'Paylaşabileceğiniz dayanak belgelere veya verilere bağlantı verin. Bir iş ortağı dizininde, ürün listesinde veya müşteri hikâyesinde markanızla ilgili eski bilgiler varsa bunların düzeltilmesini isteyin. Yeni kaynak ortaklarınızın kitlesinin zaten sorduğu soruları yanıtlıyorsa onlarla paylaşın.',
        ),
        copy(
          'The KDD study that introduced GEO found visibility gains for some edits in its benchmark, with results varying by domain. A later live-web preprint tested fictional brands and found differences across engines and sensitivity to the order of candidate URLs. Use the research to choose what to test, then measure your own category. Read the [KDD GEO study](https://arxiv.org/abs/2311.09735) for the benchmark and the [LIVE-GEO preprint](https://arxiv.org/abs/2611.01126) for comparisons across engines.',
          'El estudio de KDD que presentó GEO observó aumentos de visibilidad con algunas modificaciones en su prueba, con resultados variables según el ámbito. Un preprint posterior probó marcas ficticias en la web pública y observó diferencias entre motores y sensibilidad al orden de las URL candidatas. Usa la investigación para decidir qué probar y mide después en tu categoría. Consulta el [estudio GEO de KDD](https://arxiv.org/abs/2311.09735) para conocer la prueba y el [preprint LIVE-GEO](https://arxiv.org/abs/2611.01126) para comparar motores.',
          'GEO’yu tanıtan KDD çalışmasında bazı düzenlemeler, araştırmanın test ortamında görünürlüğü artırdı. Sonuçlar konu alanına göre değişti. Daha sonra yayımlanan bir ön baskı, açık web’de kurgusal markaları test etti ve sonuçların motorlar arasında ve aday URL’lerin sunulma sırasına göre değiştiğini buldu. Araştırmayı neyi deneyeceğinize karar vermek için kullanın ve kendi kategorinizde ölçün. Test düzeneği için [KDD GEO çalışmasına](https://arxiv.org/abs/2311.09735), motorlar arası karşılaştırmalar için ise [LIVE-GEO ön baskısına](https://arxiv.org/abs/2611.01126) bakın.',
        ),
      ],
    },
    {
      id: 'rerun-and-measure',
      title: copy(
        'Days 22–30 · Rerun the prompts and decide what to fix next',
        'Días 22–30 · Repite las preguntas y decide qué mejorar después',
        '22–30. günler · Soruları yeniden çalıştırın ve sonraki iyileştirmeyi seçin',
      ),
      paragraphs: [
        copy(
          'Rerun the same question set under the same settings. Compare like-for-like runs by platform and question type. Count each valid answer once per metric, even when it mentions your brand several times or links to several pages. Calculate mentions and recommendations for discovery and comparison prompts that omit your brand. Report branded fact checks separately.',
          'Repite el mismo conjunto de preguntas con los mismos ajustes. Compara ejecuciones equivalentes por plataforma y tipo de pregunta. Cuenta cada respuesta válida una vez por métrica, aunque mencione tu marca varias veces o enlace varias páginas. Calcula menciones y recomendaciones para las preguntas de descubrimiento y comparación que omitan tu marca. Presenta por separado las verificaciones que la incluyen.',
          'Aynı soru grubunu aynı ayarlarla yeniden çalıştırın. Her platform ve soru türünde birbiriyle karşılaştırılabilir denemelere bakın. Yanıt markanızı birden çok kez ansa veya birkaç sayfanıza bağlantı verse bile her ölçütte bir kez sayın. Markanızı içermeyen keşif ve karşılaştırma sorularındaki anılma ve önerileri hesaplayın. Marka adını içeren doğrulamaları ayrı raporlayın.',
        ),
        copy(
          'Keep numerators and denominators beside the rates, note what changed and check whether shifts repeat. Use [Google Search Console AI reporting](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) for AI-feature impressions and clicks where available, and [Bing AI Performance report](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) for citation activity on supported surfaces. Read our [guide to measuring AI search visibility](/blog/measuring-ai-search-visibility) to connect those observations to visits and outcomes.',
          'Conserva el numerador y el denominador junto a cada tasa, anota los cambios y comprueba si se repiten. Consulta los [informes de IA de Google Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) para ver impresiones y clics de funciones de IA cuando estén disponibles, y [informe AI Performance de Bing](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) para las citas de las plataformas compatibles. Nuestra [guía de medición de visibilidad en IA](/blog/measuring-ai-search-visibility) explica cómo relacionar estas observaciones con visitas y resultados.',
          'Oranların yanında pay ve paydayı saklayın, nelerin değiştiğini not edin ve değişimlerin tekrarlanıp tekrarlanmadığını kontrol edin. Mevcut olduğunda yapay zekâ özelliklerinin gösterim ve tıklamaları için [Google Search Console yapay zekâ raporlarına](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), desteklenen hizmetlerdeki atıflar için [Bing AI Performance raporuna](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) bakın. Bu gözlemleri ziyaret ve sonuçlarla ilişkilendirmek için [yapay zekâ görünürlüğü ölçüm rehberimizi](/blog/measuring-ai-search-visibility) kullanın.',
        ),
      ],
      bullets: [
        copy(
          'Mention rate = valid answers that name your brand ÷ valid answers tested.',
          'Tasa de mención = respuestas válidas que nombran tu marca ÷ respuestas válidas evaluadas.',
          'Anılma oranı = markanızı adlandıran geçerli yanıtlar ÷ test edilen geçerli yanıtlar.',
        ),
        copy(
          'Owned citation rate = valid answers linking to your domain ÷ valid answers tested.',
          'Tasa de citas a tu dominio = respuestas válidas con enlace a tu dominio ÷ respuestas válidas evaluadas.',
          'Kendi alan adınıza atıf oranı = alan adınıza bağlantı veren geçerli yanıtlar ÷ test edilen geçerli yanıtlar.',
        ),
        copy(
          'Accuracy rate = valid answers describing your brand correctly ÷ valid answers that describe your brand.',
          'Tasa de exactitud = respuestas válidas que describen tu marca correctamente ÷ respuestas válidas que describen tu marca.',
          'Doğruluk oranı = markanızı doğru tanımlayan geçerli yanıtlar ÷ markanızı tanımlayan geçerli yanıtlar.',
        ),
      ],
    },
    {
      id: 'worked-example',
      title: copy(
        'Worked example · Multi-warehouse Shopify inventory',
        'Ejemplo práctico · Inventario de Shopify en varios almacenes',
        'Uygulamalı örnek · Shopify’da çok depolu stok yönetimi',
      ),
      paragraphs: [
        copy(
          'Imagine a buyer asks “Which inventory planning tools support multi-warehouse Shopify stores?” The answer names competitors and links to a comparison guide. Your integration page confirms Shopify support and leaves open whether users can forecast stock by warehouse. A branded follow-up such as “Does [brand] forecast inventory separately for each warehouse?” isolates the factual gap.',
          'Imagina que un comprador pregunta «¿Qué herramientas de planificación de inventario son compatibles con tiendas Shopify con varios almacenes?». La IA nombra a competidores y enlaza una guía comparativa. Tu página de integración confirma la compatibilidad con Shopify, pero deja abierta la duda sobre la previsión de existencias por almacén. Una pregunta de seguimiento como «¿[Marca] permite prever el inventario por separado para cada almacén?» aísla la duda concreta.',
          'Bir alıcının “Birden çok depoya sahip Shopify mağazalarını hangi stok planlama araçları destekliyor?” diye sorduğunu düşünün. Yanıt rakipleri anıyor ve bir karşılaştırma rehberine bağlantı veriyor. Entegrasyon sayfanız Shopify desteğini doğruluyor. Depo bazında stok tahmini yapılıp yapılamayacağı ise açık kalıyor. “[Marka] her depo için ayrı stok tahmini yapıyor mu?” gibi markalı bir takip sorusu, eksik bilgiyi ortaya çıkarır.',
        ),
        copy(
          'Update the integration page with the actual warehouse configuration, which plans support it, what happens when stock is transferred, and a screenshot of the workflow. Link to the setup instructions and date the details. Rerun both questions. If your brand begins appearing but the warehouse details remain wrong, correct the factual description next. If one platform cites the page, record that observation for that platform.',
          'Actualiza la página con la configuración real de almacenes, los planes compatibles, lo que ocurre al transferir existencias y una captura del flujo de trabajo. Enlaza las instrucciones de configuración y fecha los datos. Repite ambas preguntas. Si tu marca empieza a aparecer con datos incorrectos sobre los almacenes, corrige primero esa descripción. Si una plataforma cita la página, registra la observación para esa plataforma.',
          'Entegrasyon sayfasına gerçek depo yapılandırmasını, özelliği destekleyen paketleri, stok aktarıldığında ne olduğunu ve iş akışının ekran görüntüsünü ekleyin. Kurulum talimatlarına bağlantı verin ve bilgilerin tarihini belirtin. İki soruyu yeniden çalıştırın. Markanız görünmeye başladığı hâlde depo ayrıntıları yanlışsa önce açıklamadaki bilgileri düzeltin. Sayfaya yalnızca bir platform atıf yapıyorsa gözlemi o platform için kaydedin.',
        ),
        copy(
          'Keep the prompt set, the baseline, the list of pages you changed and the next two gaps worth fixing. You can repeat the process as your product and buyers’ questions change. See [Citevia’s GEO strategy service](/services/geo-strategy) for help planning the next set of changes.',
          'Conserva el conjunto de preguntas, el punto de partida, la lista de páginas modificadas y las dos próximas carencias que merezca la pena resolver. Puedes repetir el proceso cuando cambien tu producto y las preguntas de los compradores. Consulta el [servicio de estrategia GEO de Citevia](/services/geo-strategy) para planificar los próximos cambios.',
          'Soru grubunu, başlangıç ölçümünü, değiştirdiğiniz sayfaların listesini ve ele alacağınız sonraki iki eksiği saklayın. Ürününüz ve alıcı soruları değiştikçe süreci tekrarlayabilirsiniz. Sonraki değişiklikleri planlamak için [Citevia’nın GEO stratejisi hizmetini](/services/geo-strategy) inceleyin.',
        ),
      ],
    },
  ],
  faq: {
    title: copy(
      'Questions about running a GEO sprint',
      'Preguntas sobre el plan de GEO de 30 días',
      '30 günlük GEO planı hakkında sorular',
    ),
    items: [
      {
        question: copy(
          'How do SEO, AEO and GEO fit together?',
          '¿Cómo se relacionan SEO, AEO y GEO?',
          'SEO, AEO ve GEO birbiriyle nasıl ilişkili?',
        ),
        answer: copy(
          'SEO helps search engines discover and surface useful pages. Answer engine optimization (AEO) emphasizes giving a clear, verifiable answer to a specific question. GEO focuses on what generative systems say about you and which sources they use. A crawlable product page with a useful answer and supporting evidence can serve all three.',
          'El SEO ayuda a los motores de búsqueda a descubrir y mostrar páginas útiles. La optimización para motores de respuesta (AEO) se centra en dar una respuesta clara y verificable a una pregunta concreta. GEO se centra en lo que dicen de ti los sistemas generativos y en qué fuentes usan. Una página de producto rastreable con una respuesta útil y pruebas puede servir a los tres objetivos.',
          'SEO, arama motorlarının yararlı sayfaları keşfetmesine ve göstermesine yardımcı olur. Yanıt motoru optimizasyonu (AEO), belirli bir soruya açık ve doğrulanabilir bir yanıt vermeye odaklanır. GEO, üretken sistemlerin sizin hakkınızda ne söylediği ve hangi kaynakları kullandığıyla ilgilenir. Taranabilir bir ürün sayfası, yararlı bir yanıt ve destekleyici kanıt sunduğunda üç amaca da hizmet edebilir.',
        ),
      },
      {
        question: copy(
          'Can I expect more citations in 30 days?',
          '¿Puedo esperar más citas en 30 días?',
          '30 günde daha fazla atıf bekleyebilir miyim?',
        ),
        answer: copy(
          'Treat 30 days as a work and review cycle. You can establish a baseline, publish corrections and repeat your tests. When results shift, check that the updated pages are accessible and that the pattern repeats before drawing conclusions. Search platforms decide whether and when to surface a page.',
          'Toma los 30 días como un ciclo de trabajo y revisión. Puedes establecer un punto de partida, publicar correcciones y repetir las pruebas. Si los resultados cambian, verifica que las páginas actualizadas sean accesibles y que el patrón se repita antes de sacar conclusiones. Cada plataforma decide si muestra una página y cuándo.',
          '30 günü bir çalışma ve değerlendirme döngüsü olarak görün. Başlangıç ölçümü yapabilir, düzeltmeleri yayımlayabilir ve testleri tekrarlayabilirsiniz. Sonuçlar değişirse çıkarım yapmadan önce güncellenen sayfalara erişilebildiğini ve değişimin tekrarlandığını kontrol edin. Bir sayfanın gösterilip gösterilmeyeceğine ve ne zaman gösterileceğine arama platformları karar verir.',
        ),
      },
      {
        question: copy(
          'Does Google AI search require special schema or llms.txt?',
          '¿La búsqueda con IA de Google requiere un esquema especial o llms.txt?',
          'Google’ın yapay zekâ araması özel şema veya llms.txt gerektiriyor mu?',
        ),
        answer: copy(
          'Google applies its existing Search requirements and ignores llms.txt. Prioritize whether the page is crawlable, indexed and eligible for a snippet. Supported structured data can still help a page qualify for rich results.',
          'Google aplica los requisitos existentes de Búsqueda e ignora llms.txt. Prioriza que la página se pueda rastrear, esté indexada y pueda mostrarse con un fragmento. Los datos estructurados compatibles pueden seguir ayudando a cumplir los requisitos de resultados enriquecidos.',
          'Google mevcut Arama gereksinimlerini uygular ve llms.txt dosyasını dikkate almaz. Önce sayfanın taranabilir, dizine eklenmiş ve arama sonucu özetiyle gösterilmeye uygun olmasına bakın. Desteklenen yapılandırılmış veriler, sayfanın zengin sonuçlara uygun hâle gelmesine yardımcı olabilir.',
        ),
      },
      {
        question: copy(
          'What if different engines give different answers?',
          '¿Qué hago si distintos motores dan respuestas diferentes?',
          'Farklı motorlar farklı yanıtlar verirse ne yapmalıyım?',
        ),
        answer: copy(
          'Keep platform-level records and repeat priority prompts in fresh conversations. Compare the cited URLs, wording and factual claims in each result. A repeated gap on one platform gives you a specific source or page to investigate. A pattern across platforms gives you a stronger reason to prioritize that work.',
          'Mantén registros por plataforma y repite las preguntas prioritarias en conversaciones nuevas. Compara las URL citadas, la redacción y las afirmaciones de cada resultado. Una carencia repetida en una plataforma te da una fuente o página concreta que investigar. Un patrón común a varias plataformas aporta un motivo más sólido para priorizar ese trabajo.',
          'Kayıtları platform bazında tutun ve öncelikli soruları yeni konuşmalarda tekrarlayın. Her sonuçta atıf verilen adresleri, ifadeleri ve iddiaları karşılaştırın. Bir platformda tekrarlanan eksiklik, inceleyebileceğiniz belirli bir kaynağa veya sayfaya işaret eder. Birden çok platformda görülen örüntü, çalışmaya öncelik vermek için daha güçlü gerekçe sağlar.',
        ),
      },
    ],
  },
  translations,
};

copy(
  `${geoPlaybook.seoTitle} | Citevia`,
  `${translations.es[geoPlaybook.seoTitle]} | Citevia`,
  `${translations.tr[geoPlaybook.seoTitle]} | Citevia`,
);
export const geoPlaybookTranslations = translations;
export const geoPlaybookFragments = fragments;
