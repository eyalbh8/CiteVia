import { createArticleCopy } from '../i18n/article-copy.js';

const { copy, translations, fragments } = createArticleCopy();

export const paidListiclePlacements = {
  slug: 'paid-listicle-placements',
  category: 'STRATEGY',
  published: '2026-12-09',
  updated: '2026-12-09',
  relatedService: 'strategic-pr-placement',
  focusKeyphrase: 'paid listicle placements',
  title: copy(
    'Paid listicle placements: what to check before buying',
    'Inclusiones pagadas en listas: qué revisar antes de pagar',
    'Ücretli liste yazıları: ödeme yapmadan önce neye bakmalı?',
  ),
  seoTitle: copy(
    'Paid Listicle Placements: Buyer Checklist',
    'Inclusiones pagadas en listas: qué revisar',
    'Ücretli Liste Yazıları: Satın Alma Kontrolü',
  ),
  description: copy(
    'Evaluate paid listicle placements for AI search. Check audience fit, disclosures, link rules and delivery terms before spending your marketing budget.',
    'Evalúa las inclusiones pagadas en listas para búsquedas con IA. Revisa audiencia, avisos publicitarios, enlaces y condiciones antes de invertir.',
    'Yapay zekâ araması için ücretli liste yazılarını değerlendirin. Bütçe ayırmadan önce kitleyi, reklam açıklamalarını, bağlantıları ve koşulları kontrol edin.',
  ),
  takeaway: copy(
    'Buy paid listicle placements only when the proposed advertising has a credible audience and clear delivery terms. A listicle is an article organized as a list, such as “best tools for small teams.” Check the exact page, how payment is disclosed and what the publisher will maintain. Being included in a cited article does not guarantee that an assistant will recommend your brand.',
    'Paga por aparecer en un artículo de lista solo cuando la publicidad propuesta tenga una audiencia creíble y condiciones claras. Estos artículos presentan opciones, como “las mejores herramientas para equipos pequeños”. Revisa la página exacta, cómo se identifica el pago y qué mantendrá el editor. Aparecer en un artículo citado no garantiza que un asistente recomiende tu marca.',
    'Ücretli liste yazılarına yalnızca önerilen reklamın gerçekçi bir kitlesi ve açık teslim koşulları varsa bütçe ayırın. Liste yazısı, “küçük ekipler için en iyi araçlar” gibi seçenekleri sıralayan bir makaledir. Tam sayfayı, ödemenin nasıl açıklandığını ve yayıncının neleri güncel tutacağını kontrol edin. Atıf alan bir yazıda yer almak, asistanın markanızı önermesini garanti etmez.',
  ),
  sections: [
    {
      id: 'check-the-offer',
      title: copy(
        'Start with the exact placement offer',
        'Empieza por la oferta concreta de inclusión',
        'Önce somut yayın teklifini inceleyin',
      ),
      paragraphs: [
        copy(
          'A founder in a [November 6, 2026 discussion about paid listicles](https://www.reddit.com/r/FoundersMarketing/comments/1xpik3e/llm_seo_do_best_x_tools_listicles_actually/) asks whether buying inclusion in pages cited by assistants is worthwhile. A [November 30 discussion with December follow-up](https://www.reddit.com/r/AISEOforBeginners/comments/1y9kaeo/my_offpage_aeo_formula_thats_working_for_me_right/) questions the evidence behind prescribed placement quotas. These are buying questions, not verified evidence of returns.',
          'Un fundador en un [debate del 6 de noviembre de 2026 sobre listas pagadas](https://www.reddit.com/r/FoundersMarketing/comments/1xpik3e/llm_seo_do_best_x_tools_listicles_actually/) pregunta si merece la pena pagar por aparecer en páginas citadas por asistentes. Un [debate del 30 de noviembre con respuestas en diciembre](https://www.reddit.com/r/AISEOforBeginners/comments/1y9kaeo/my_offpage_aeo_formula_thats_working_for_me_right/) cuestiona las pruebas detrás de las cuotas de inclusiones recomendadas. Son dudas de compra, no pruebas verificadas de rentabilidad.',
          'Bir girişimci, [6 Kasım 2026 tarihli ücretli liste yazıları tartışmasında](https://www.reddit.com/r/FoundersMarketing/comments/1xpik3e/llm_seo_do_best_x_tools_listicles_actually/) asistanların atıf yaptığı sayfalarda yer almak için ödeme yapmaya değip değmediğini soruyor. [Aralık ayında da yanıt alan 30 Kasım tartışması](https://www.reddit.com/r/AISEOforBeginners/comments/1y9kaeo/my_offpage_aeo_formula_thats_working_for_me_right/) ise önerilen yayın kotalarının kanıtını sorguluyor. Bunlar satın alma sorularıdır; doğrulanmış getiri kanıtları değildir.',
        ),
        copy(
          'Ask for the proposed URL and a current example before approving a package. Is the offer an existing list entry, a new sponsored article or a directory profile? Who owns the publication? A recognizable domain in a sales deck does not establish where your entry will appear. If the offer republishes your article, use our [syndication decision guide](/blog/content-syndication-ai-search) for that different arrangement.',
          'Pide la URL propuesta y un ejemplo actual antes de aprobar un paquete. ¿Se ofrece una entrada en una lista existente, un artículo patrocinado nuevo o una ficha de directorio? ¿Quién controla la publicación? Un dominio conocido en una presentación comercial no demuestra dónde aparecerás. Si se republica tu artículo, consulta nuestra [guía para decidir sobre sindicación](/blog/content-syndication-ai-search) para ese acuerdo distinto.',
          'Bir paketi onaylamadan önce önerilen URL’yi ve güncel bir örneği isteyin. Teklif mevcut bir listedeki madde mi, yeni bir sponsorlu yazı mı, yoksa dizin profili mi? Yayının sahibi kim? Satış sunumundaki tanınmış bir alan adı, kaydınızın nerede görüneceğini göstermez. Teklif makalenizin yeniden yayımlanmasını içeriyorsa bu farklı düzenleme için [içerik dağıtımına karar verme rehberimize](/blog/content-syndication-ai-search) bakın.',
        ),
      ],
    },
    {
      id: 'audience-and-evidence',
      title: copy(
        'Judge paid listicle placements by reader fit',
        'Evalúa las inclusiones pagadas según el lector',
        'Ücretli liste yazılarında okura uygunluğu değerlendirin',
      ),
      paragraphs: [
        copy(
          'Read the whole page as a buyer. Does it compare products for your actual market and use case? Check whether the entries explain meaningful differences, cite current facts and name an accountable publisher. Ask for dated evidence of the relevant audience and its measurement method. A domain-wide traffic estimate does not establish readership of the offered page.',
          'Lee toda la página como comprador. ¿Compara productos para tu mercado y caso de uso reales? Comprueba si las entradas explican diferencias útiles, citan datos actuales e identifican al editor responsable. Pide pruebas fechadas sobre la audiencia pertinente y el método de medición. Una estimación del tráfico del dominio no demuestra cuántas personas leen la página ofrecida.',
          'Sayfanın tamamını alıcı gözüyle okuyun. Gerçek pazarınıza ve kullanım durumunuza uygun ürünleri mi karşılaştırıyor? Maddeler anlamlı farkları açıklıyor, güncel bilgileri kaynaklandırıyor ve sorumlu yayıncıyı belirtiyor mu? İlgili kitleye dair tarihli kanıtı ve ölçüm yöntemini isteyin. Alan adının toplam trafik tahmini, teklif edilen sayfanın okur sayısını göstermez.',
        ),
        copy(
          'If the seller claims AI visibility, request the exact questions, dates, platforms and saved answers. Open the cited URLs yourself. Distinguish a citation to the list from a recommendation of a particular listed brand. Use our [buyer-question research framework](/blog/high-intent-prompt-intelligence) to check whether the sample reflects your customers rather than convenient demonstration prompts.',
          'Si el vendedor promete visibilidad en IA, pide las preguntas exactas, fechas, plataformas y respuestas guardadas. Abre las URL citadas. Distingue entre una cita de la lista y una recomendación de una marca concreta incluida en ella. Usa nuestro [método de investigación de preguntas de compradores](/blog/high-intent-prompt-intelligence) para comprobar si la muestra refleja a tus clientes o solo preguntas de demostración convenientes.',
          'Satıcı yapay zekâ görünürlüğü iddia ediyorsa soruların tam metnini, tarihleri, platformları ve kaydedilmiş yanıtları isteyin. Atıf yapılan URL’leri kendiniz açın. Listeye yapılan atıf ile listedeki belirli bir markanın önerilmesini ayırın. Örneklemin uygun gösteri soruları yerine müşterilerinizi yansıtıp yansıtmadığını görmek için [alıcı sorularını araştırma yöntemimizi](/blog/high-intent-prompt-intelligence) kullanın.',
        ),
      ],
    },
    {
      id: 'disclosure-and-links',
      title: copy(
        'Keep advertising and link treatment explicit',
        'Aclara la publicidad y el tratamiento de los enlaces',
        'Reklamı ve bağlantı niteliklerini açık tutun',
      ),
      paragraphs: [
        copy(
          'For disclosure, the [US FTC’s native-advertising guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses) explains that ads should be recognizable as advertising, with clear, prominent disclosures where needed. Ask to preview the label in context, including on mobile. Do not buy an undisclosed independent verdict.',
          'Sobre los avisos, la [guía de publicidad nativa de la FTC de Estados Unidos](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses) explica que los anuncios deben reconocerse como publicidad, con avisos claros y destacados cuando sean necesarios. Pide ver la etiqueta en contexto, también en móvil. No compres un veredicto aparentemente independiente que oculte el pago.',
          'Açıklamalar konusunda [ABD FTC’nin doğal reklam rehberi](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), reklamların reklam olarak anlaşılmasını ve gerektiğinde açık, belirgin açıklamalar kullanılmasını anlatır. Etiketi mobil görünüm dahil sayfa üzerinde önceden görmeyi isteyin. Ödemeyi gizleyen, bağımsızmış gibi sunulan bir değerlendirme satın almayın.',
        ),
        copy(
          '[Google’s paid-link instructions](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) prefer rel="sponsored" for paid placements; nofollow remains acceptable. Have the publisher confirm the actual link attribute. This machine-readable label is separate from the advertising disclosure readers see.',
          '[Las instrucciones de Google sobre enlaces pagados](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) prefieren rel="sponsored" para inclusiones pagadas; nofollow sigue siendo aceptable. Pide al editor que confirme el atributo real del enlace. Esta etiqueta legible por máquinas es distinta del aviso publicitario que ve el lector.',
          '[Google’ın ücretli bağlantı talimatları](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links), ücretli yerleşimlerde rel="sponsored" kullanımını tercih eder; nofollow da kabul edilir. Yayıncıdan bağlantının gerçek niteliğini doğrulamasını isteyin. Makinenin okuyabildiği bu etiket, okurun gördüğü reklam açıklamasından ayrıdır.',
        ),
        copy(
          '[Google’s link-spam policy](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) distinguishes advertising links with appropriate attributes from links bought to manipulate rankings. Decline an offer whose value depends on concealing payment or demanding ranking credit. Calling the package GEO does not remove that policy question.',
          '[La política de Google sobre spam de enlaces](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) distingue los enlaces publicitarios con atributos adecuados de los comprados para manipular posiciones. Rechaza una oferta cuyo valor dependa de ocultar el pago o exigir crédito de posicionamiento. Llamar GEO al paquete no elimina esa cuestión.',
          '[Google’ın bağlantı spam’i politikası](https://developers.google.com/search/docs/essentials/spam-policies#link-spam), uygun nitelikleri taşıyan reklam bağlantılarıyla sıralamayı etkilemek için satın alınan bağlantıları ayırır. Değeri ödemeyi gizlemeye veya sıralama avantajı talep etmeye bağlı bir teklifi reddedin. Pakete GEO demek bu politika sorununu ortadan kaldırmaz.',
        ),
      ],
    },
    {
      id: 'approval-brief',
      title: copy(
        'Write an approval brief you can verify',
        'Redacta condiciones que puedas verificar',
        'Doğrulayabileceğiniz onay koşulları yazın',
      ),
      paragraphs: [
        copy(
          'Negotiate what the publisher controls. Specify the entry, publication window, duration and correction process. Keep your product claims supportable, including limitations. Our [framework for useful comparison pages](/blog/comparison-pages-for-buyers) helps review the proposed description. Use these four checks before authorizing payment:',
          'Negocia lo que controla el editor. Especifica la entrada, el plazo de publicación, la duración y el proceso de corrección. Respalda las afirmaciones sobre tu producto, incluidas sus limitaciones. Nuestro [marco para comparativas útiles](/blog/comparison-pages-for-buyers) ayuda a revisar la descripción propuesta. Haz estas cuatro comprobaciones antes de autorizar el pago:',
          'Yayıncının kontrol edebildiği koşulları görüşün. İçeriği, yayın aralığını, süreyi ve düzeltme sürecini belirtin. Sınırlamalar dahil ürün iddialarınızı kanıtlanabilir tutun. [Faydalı karşılaştırma sayfaları yöntemimiz](/blog/comparison-pages-for-buyers) önerilen açıklamayı incelemeye yardımcı olur. Ödemeye izin vermeden önce şu dört kontrolü yapın:',
        ),
      ],
      bullets: [
        copy(
          'Fit: exact page, intended reader and evidence of a relevant audience.',
          'Afinidad: página exacta, lector previsto y pruebas de una audiencia pertinente.',
          'Uygunluk: tam sayfa, hedef okur ve ilgili kitleye dair kanıt.',
        ),
        copy(
          'Content: approved facts, visible advertising label, link destination and paid-link attribute.',
          'Contenido: datos aprobados, aviso publicitario visible, destino y atributo del enlace pagado.',
          'İçerik: onaylı bilgiler, görünür reklam etiketi, bağlantı hedefi ve ücretli bağlantı niteliği.',
        ),
        copy(
          'Delivery: publication deadline, agreed duration and remedy if the entry is missing or removed early.',
          'Entrega: fecha límite, duración acordada y solución si la entrada falta o se retira antes de tiempo.',
          'Teslim: yayın son tarihi, kararlaştırılan süre ve içerik yayımlanmaz ya da erken kaldırılırsa uygulanacak çözüm.',
        ),
        copy(
          'Maintenance: named contact, correction turnaround and what remains when payment ends.',
          'Mantenimiento: contacto responsable, plazo de corrección y qué permanece al terminar el pago.',
          'Bakım: sorumlu kişi, düzeltme süresi ve ödeme sona erdiğinde yayında kalacak içerik.',
        ),
      ],
      example: {
        title: copy(
          'Illustrative example: revise the offer before buying',
          'Ejemplo ilustrativo: revisa la oferta antes de pagar',
          'Açıklayıcı örnek: satın almadan önce teklifi düzeltin',
        ),
        text: copy(
          'A fictional inventory-software company receives an offer for a “guaranteed AI recommendation.” The publisher can actually supply a sponsored entry in a retail-software comparison. The company requests audience evidence, a clear label, accurate warehouse limitations and a correction contact. It considers a limited advertising trial only after those terms are clear. It declines if the seller insists the price is justified solely by guaranteed AI selection. This is a decision example, not a Citevia result.',
          'Una empresa ficticia de software de inventario recibe una oferta de “recomendación garantizada en IA”. En realidad, el editor puede proporcionar una entrada patrocinada en una comparativa de software comercial. La empresa pide pruebas de audiencia, una etiqueta clara, limitaciones de almacenes precisas y un contacto para correcciones. Solo considera una prueba publicitaria limitada cuando esas condiciones están claras. Rechaza la oferta si el vendedor justifica el precio únicamente con una selección garantizada por IA. Es un ejemplo de decisión, no un resultado de Citevia.',
          'Kurgusal bir stok yazılımı şirketi, “garantili yapay zekâ önerisi” teklifi alır. Yayıncının gerçekte sağlayabildiği şey, perakende yazılımları karşılaştırmasında sponsorlu bir bölümdür. Şirket kitle kanıtı, açık bir etiket, depo sınırlamalarının doğru açıklanmasını ve düzeltme için bir irtibat kişisi ister. Ancak bu koşullar netleşince sınırlı bir reklam denemesini değerlendirir. Satıcı fiyatı yalnızca garantili yapay zekâ seçimiyle gerekçelendiriyorsa teklifi reddeder. Bu bir karar örneğidir; Citevia sonucu değildir.',
        ),
      },
    },
    {
      id: 'renewal-decision',
      title: copy(
        'Renew against the agreed outcome',
        'Renueva según el resultado acordado',
        'Yenilemeyi kararlaştırılan sonuca göre değerlendirin',
      ),
      paragraphs: [
        copy(
          'After publication, inspect the live entry and follow its link. Record delivery separately from relevant visits, qualified inquiries and sampled AI answers. If an assistant cites the publisher, record that publisher URL; do not report an owned-site citation. Repeat the same buyer questions and keep answers that omit your brand as well as those that name it.',
          'Tras la publicación, revisa la entrada pública y sigue su enlace. Registra la entrega por separado de las visitas pertinentes, consultas cualificadas y respuestas de IA observadas. Si un asistente cita al editor, registra esa URL; no la presentes como una cita de tu propio sitio. Repite las mismas preguntas de compradores y conserva tanto las respuestas que omiten tu marca como las que la nombran.',
          'Yayımdan sonra canlı içeriği inceleyin ve bağlantısını açın. Teslimi; ilgili ziyaretlerden, nitelikli taleplerden ve örneklenen yapay zekâ yanıtlarından ayrı kaydedin. Asistan yayıncıya atıf yapıyorsa o yayıncı URL’sini yazın; bunu kendi sitenize yapılan atıf olarak raporlamayın. Aynı alıcı sorularını tekrarlayın ve markanızı anmayan yanıtları da ananlar kadar saklayın.',
        ),
        copy(
          'Set a review date and spending limit before the trial. Renew when the agreed evidence supports the advertising objective; revise or stop when delivery or audience quality falls short. Our [guide to separating visibility and business measures](/blog/measuring-ai-search-visibility) supplies the reporting definitions. A later citation may be worth investigating, but it does not prove that the payment caused it.',
          'Fija una fecha de revisión y un límite de gasto antes de la prueba. Renueva cuando las pruebas acordadas respalden el objetivo publicitario; modifica o detén la acción si fallan la entrega o la calidad de la audiencia. Nuestra [guía para separar visibilidad y resultados de negocio](/blog/measuring-ai-search-visibility) aporta las definiciones de medición. Una cita posterior puede merecer análisis, pero no demuestra que el pago la haya causado.',
          'Denemeden önce inceleme tarihini ve harcama sınırını belirleyin. Kararlaştırılan kanıt reklam amacını destekliyorsa yenileyin; teslim veya kitle kalitesi yetersizse değiştirin ya da durdurun. [Görünürlük ile iş sonuçlarını ayırma rehberimiz](/blog/measuring-ai-search-visibility) raporlama tanımlarını sunar. Sonradan görülen bir atıf incelenmeye değer olabilir; ancak ödemenin buna neden olduğunu kanıtlamaz.',
        ),
      ],
    },
  ],
  faq: {
    title: copy(
      'Questions before paying for a list entry',
      'Preguntas antes de pagar por aparecer en una lista',
      'Listede yer almak için ödeme yapmadan önce sorular',
    ),
    items: [
      {
        question: copy(
          'Should we pay extra for the number-one position?',
          '¿Deberíamos pagar más por la primera posición?',
          'İlk sıra için daha fazla ödeme yapmalı mıyız?',
        ),
        answer: copy(
          'A prominent advertising position may have value to readers, but it does not reserve a place in an AI answer. Ask what the ranking means and whether payment determines it. Do not approve wording that presents a purchased position as an independently earned best-product verdict.',
          'Una posición publicitaria destacada puede tener valor ante los lectores, pero no reserva un lugar en una respuesta de IA. Pregunta qué significa el orden y si lo determina el pago. No apruebes textos que presenten una posición comprada como un veredicto independiente de mejor producto.',
          'Dikkat çeken bir reklam konumu okurlar açısından değer taşıyabilir; ancak yapay zekâ yanıtında yer ayırmaz. Sıralamanın ne anlama geldiğini ve ödeme ile belirlenip belirlenmediğini sorun. Satın alınan konumu bağımsız değerlendirmeyle kazanılmış en iyi ürün sonucu gibi sunan metni onaylamayın.',
        ),
      },
      {
        question: copy(
          'Does a sponsored link make the placement useless?',
          '¿Un enlace sponsored hace inútil la inclusión?',
          'Sponsored bağlantı, yayını değersiz mi kılar?',
        ),
        answer: copy(
          'No. Readers can still follow the link. Judge the advertising by audience fit and observed outcomes. The attribute describes the paid relationship; it promises no AI citation benefit.',
          'No. Los lectores pueden seguir el enlace. Evalúa la publicidad según su audiencia y los resultados observados. El atributo describe la relación pagada; no promete beneficios de citas en IA.',
          'Hayır. Okurlar bağlantıyı açabilir. Reklamı kitle uygunluğu ve gözlenen sonuçlarla değerlendirin. Nitelik, ücretli ilişkiyi tanımlar; yapay zekâ atıflarında fayda vaat etmez.',
        ),
      },
      {
        question: copy(
          'Do several paid lists count as independent endorsements?',
          '¿Varias listas pagadas cuentan como recomendaciones independientes?',
          'Birden fazla ücretli liste bağımsız onay sayılır mı?',
        ),
        answer: copy(
          'Record them as paid placements. Several publishers repeating your supplied description do not create several independent product tests. Preserve who wrote the claims, what was checked and which entries were sponsored. Report actual recommendations separately from the number of purchased appearances.',
          'Regístralas como inclusiones pagadas. Varios editores que repiten la descripción que proporcionas no equivalen a varias pruebas independientes del producto. Conserva quién escribió las afirmaciones, qué se comprobó y qué entradas fueron patrocinadas. Separa las recomendaciones reales del número de apariciones compradas.',
          'Bunları ücretli yayınlar olarak kaydedin. Birden fazla yayıncının sağladığınız açıklamayı tekrarlaması, birden fazla bağımsız ürün testi oluşturmaz. İddiaları kimin yazdığını, nelerin kontrol edildiğini ve hangi bölümlerin sponsorlu olduğunu saklayın. Gerçek önerileri, satın alınan görünüm sayısından ayrı raporlayın.',
        ),
      },
      {
        question: copy(
          'What if the placement brings inquiries but no AI citations?',
          '¿Y si la inclusión genera consultas pero ninguna cita en IA?',
          'Yayın talep getiriyor ama yapay zekâ atfı getirmiyorsa?',
        ),
        answer: copy(
          'Evaluate those inquiries against the advertising objective and total cost. Relevant, verified business interest can justify an ad without an observed citation. Keep the attribution limits visible, and do not describe the result as an AI-search improvement when that is not what you measured.',
          'Evalúa esas consultas según el objetivo publicitario y el coste total. Un interés comercial pertinente y verificado puede justificar un anuncio sin citas observadas. Explica los límites de atribución y no describas el resultado como una mejora en búsquedas con IA si eso no es lo que mediste.',
          'Bu talepleri reklam amacı ve toplam maliyetle değerlendirin. İlgili ve doğrulanmış ticari ilgi, gözlenen bir atıf olmasa da reklamı haklı çıkarabilir. İlişkilendirmenin sınırlarını belirtin ve ölçtüğünüz şey bu değilse sonucu yapay zekâ aramasında iyileşme olarak tanımlamayın.',
        ),
      },
      {
        question: copy(
          'Must we buy a placement to correct an existing listing?',
          '¿Tenemos que pagar para corregir una ficha existente?',
          'Mevcut kaydı düzeltmek için yayın satın almak zorunda mıyız?',
        ),
        answer: copy(
          'Request the factual correction through the publisher’s stated process first. Supply the exact field and a public source supporting the replacement. Keep that request separate from any advertising proposal. If the publisher will not correct it, preserve the record and review whether the site is a suitable partner.',
          'Solicita primero la corrección por el proceso indicado por el editor. Aporta el campo exacto y una fuente pública que respalde el cambio. Mantén esa solicitud separada de cualquier propuesta publicitaria. Si el editor no lo corrige, conserva el registro y reconsidera si el sitio es un socio adecuado.',
          'Önce yayıncının belirttiği süreç üzerinden olgusal düzeltme isteyin. Tam alanı ve yeni bilgiyi destekleyen kamuya açık kaynağı verin. Bu talebi reklam teklifinden ayrı tutun. Yayıncı düzeltmeyi reddederse kaydı saklayın ve sitenin uygun bir iş ortağı olup olmadığını değerlendirin.',
        ),
      },
    ],
  },
};

paidListiclePlacements.translations = translations;
copy(
  `${paidListiclePlacements.seoTitle} | Citevia`,
  `${translations.es[paidListiclePlacements.seoTitle]} | Citevia`,
  `${translations.tr[paidListiclePlacements.seoTitle]} | Citevia`,
);
export const paidListicleTranslations = translations;
export const paidListicleFragments = fragments;
