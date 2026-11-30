import { createArticleCopy } from '../i18n/article-copy.js';

const { copy, translations, fragments } = createArticleCopy();

export const missingAiTraffic = {
  slug: 'missing-ai-traffic-ga4',
  category: 'MEASUREMENT',
  published: '2026-11-30',
  updated: '2026-11-30',
  relatedService: 'geo-reporting-and-analytics',
  title: copy(
    'Missing AI traffic in GA4? Check the report filters',
    '¿Falta tráfico de IA en GA4? Revisa los filtros del informe',
    'GA4’te yapay zekâ trafiği eksik mi? Rapor filtrelerini inceleyin',
  ),
  seoTitle: copy(
    'Missing AI Traffic in GA4: Check the Filters',
    'Tráfico de IA ausente en GA4: revisa los filtros',
    'GA4’te Eksik Yapay Zekâ Trafiği: Filtre Kontrolü',
  ),
  focusKeyphrase: copy(
    'missing AI traffic in GA4',
    'tráfico de IA ausente en GA4',
    'GA4’te eksik yapay zekâ trafiği',
  ),
  description: copy(
    'Investigate missing AI traffic in GA4: compare session sources, repair referral-only filters and verify the report before declaring a traffic loss.',
    'Investiga el tráfico de IA ausente en GA4: compara fuentes de sesión, corrige filtros de referencia y verifica el informe antes de declarar una caída.',
    'GA4’te eksik yapay zekâ trafiğini araştırın: oturum kaynaklarını karşılaştırın, yönlendirme filtrelerini düzeltin ve düşüş bildirmeden raporu doğrulayın.',
  ),
  takeaway: copy(
    'Missing AI traffic in GA4 can be a reporting problem. Compare the same session sources and dates with and without the old filter. A rule that accepts only referral can exclude visits recorded as ai-assistant. Repair a demonstrated mismatch, then verify the saved report. Do not relabel Direct traffic as AI to fill an unexplained gap.',
    'El tráfico de IA ausente en GA4 puede deberse al informe. Compara las mismas fuentes de sesión y fechas con el filtro antiguo y sin él. Una regla que solo acepta referral puede excluir visitas registradas como ai-assistant. Corrige la discrepancia demostrada y verifica el informe guardado. No reclasifiques el tráfico directo como IA para cubrir una diferencia sin explicar.',
    'GA4’te eksik yapay zekâ trafiği rapordan kaynaklanabilir. Aynı oturum kaynaklarını ve tarihleri eski filtreyle ve filtresiz karşılaştırın. Yalnızca referral değerini kabul eden bir kural, ai-assistant olarak kaydedilen ziyaretleri dışlayabilir. Kanıtlanan uyuşmazlığı düzeltip kaydedilen raporu doğrulayın. Açıklanamayan farkı kapatmak için doğrudan trafiği yapay zekâ olarak yeniden etiketlemeyin.',
  ),
  sections: [
    {
      id: 'identify-the-missing-row',
      title: copy(
        'Start with the missing GA4 row',
        'Empieza por la fila que falta en GA4',
        'GA4’te eksik olan satırla başlayın',
      ),
      paragraphs: [
        copy(
          'One practitioner in a [June 2026 discussion about the AI Assistant channel](https://www.reddit.com/r/GoogleAnalytics/comments/1tum9s4/has_anyone_actually_seen_the_new_ai_assistant/) describes an apparent drop to zero after source/medium changed from referral to ai-assistant. A [November 20 attribution question](https://support.google.com/analytics/thread/478433247/llm-traffic-attribution-in-analytics?hl=en) asks why some assistant visits appear as referrals and others may be Direct. These reports identify troubleshooting questions, not a universal explanation for falling traffic.',
          'Un profesional en un [debate de junio de 2026 sobre el canal Asistente de IA](https://www.reddit.com/r/GoogleAnalytics/comments/1tum9s4/has_anyone_actually_seen_the_new_ai_assistant/) describe una aparente caída a cero después de que fuente/medio pasara de referral a ai-assistant. Una [pregunta del 20 de noviembre sobre atribución](https://support.google.com/analytics/thread/478433247/llm-traffic-attribution-in-analytics?hl=en) plantea por qué algunas visitas de asistentes aparecen como referencias y otras podrían ser directas. Estos casos señalan dudas de diagnóstico, no una explicación universal de las caídas de tráfico.',
          'Bir uzman, [Yapay Zekâ Asistanı kanalı hakkındaki Haziran 2026 tartışmasında](https://www.reddit.com/r/GoogleAnalytics/comments/1tum9s4/has_anyone_actually_seen_the_new_ai_assistant/) kaynak/aracı değeri referral yerine ai-assistant olduğunda trafiğin sıfıra düşmüş gibi göründüğünü anlatıyor. [20 Kasım tarihli ilişkilendirme sorusu](https://support.google.com/analytics/thread/478433247/llm-traffic-attribution-in-analytics?hl=en), bazı asistan ziyaretlerinin neden yönlendirme, bazılarının ise doğrudan trafik olarak görünebildiğini soruyor. Bu paylaşımlar araştırılacak sorunları gösterir; her trafik düşüşünü açıklamaz.',
        ),
        copy(
          'Save the failing chart and its configuration before editing. Record the property, date range, metric, dimensions, filters and whether it uses the default or a custom channel group. Write the symptom precisely: “this saved report omits a source visible in Traffic acquisition” gives the analyst a testable problem.',
          'Guarda el gráfico y su configuración antes de editar. Anota la propiedad, fechas, métrica, dimensiones, filtros y si usa el grupo de canales predeterminado o uno personalizado. Describe el síntoma con precisión: «este informe guardado omite una fuente visible en Adquisición de tráfico» ofrece un problema que el analista puede comprobar.',
          'Düzenlemeden önce sorunlu grafiği ve yapılandırmasını kaydedin. Mülkü, tarih aralığını, metriği, boyutları, filtreleri ve varsayılan mı özel mi kanal grubu kullandığını not edin. Belirtiyi açık yazın: “Bu kayıtlı rapor, Trafik edinme raporunda görünen bir kaynağı atlıyor” ifadesi analiste sınanabilir bir sorun verir.',
        ),
      ],
    },
    {
      id: 'compare-session-sources',
      title: copy(
        'Compare session sources before changing collection',
        'Compara fuentes de sesión antes de cambiar la recogida',
        'Veri toplamayı değiştirmeden oturum kaynaklarını karşılaştırın',
      ),
      paragraphs: [
        copy(
          'For the reference view, open the [GA4 Traffic acquisition report](https://support.google.com/analytics/answer/12923437?hl=en). Use Session source / medium with Sessions for a completed date range. Inspect the source you expected to see without restricting the medium to referral. Keep this unfiltered reference beside a copy of the failing report.',
          'Para la vista de referencia, abre el [informe Adquisición de tráfico de GA4](https://support.google.com/analytics/answer/12923437?hl=en). Usa Fuente/medio de la sesión con Sesiones para un periodo completo. Inspecciona la fuente esperada sin limitar el medio a referral. Conserva esta referencia sin filtrar junto a una copia del informe que falla.',
          'Referans görünümü için [GA4 Trafik edinme raporunu](https://support.google.com/analytics/answer/12923437?hl=en) açın. Tamamlanmış bir tarih aralığında Oturum kaynağı/aracı boyutunu Oturumlar metriğiyle kullanın. Beklediğiniz kaynağı, aracıyı referral ile sınırlamadan inceleyin. Bu filtresiz referansı sorunlu raporun kopyasıyla yan yana tutun.',
        ),
        copy(
          'Google’s [current channel definitions](https://support.google.com/analytics/answer/9756891?hl=en) classify the ai-assistant medium in AI Assistant and assign that medium for recognized assistant referrers. Therefore, an older referral-only condition can miss those rows. Check the actual values in your property before deciding this explains the drop.',
          'Las [definiciones actuales de canales de Google](https://support.google.com/analytics/answer/9756891?hl=en) clasifican el medio ai-assistant en Asistente de IA y lo asignan a referencias de asistentes reconocidos. Por tanto, una condición antigua que solo acepte referral puede omitir esas filas. Comprueba los valores reales de tu propiedad antes de atribuirles la caída.',
          'Google’ın [güncel kanal tanımları](https://support.google.com/analytics/answer/9756891?hl=en), ai-assistant aracısını Yapay Zekâ Asistanı kanalında sınıflandırır ve tanınan asistan yönlendirmelerine bu aracıyı atar. Bu nedenle yalnızca referral kabul eden eski bir koşul bu satırları atlayabilir. Düşüşü buna bağlamadan önce mülkünüzdeki gerçek değerleri kontrol edin.',
        ),
        copy(
          'Keep the comparison at session scope. Google’s [acquisition-report comparison](https://support.google.com/analytics/answer/14731736?hl=en) distinguishes first-user acquisition from session acquisition. A chart using First user source is answering a different question. Match the scope, metric and dates before expecting equal totals.',
          'Mantén la comparación en el ámbito de sesión. La [comparación de informes de adquisición de Google](https://support.google.com/analytics/answer/14731736?hl=en) distingue la adquisición del primer usuario de la adquisición de sesiones. Un gráfico con Primera fuente del usuario responde a otra pregunta. Iguala el ámbito, la métrica y las fechas antes de esperar totales idénticos.',
          'Karşılaştırmayı oturum kapsamıyla sınırlayın. Google’ın [edinme raporları karşılaştırması](https://support.google.com/analytics/answer/14731736?hl=en), ilk kullanıcı edinmesini oturum edinmesinden ayırır. İlk kullanıcı kaynağını kullanan grafik farklı bir soruyu yanıtlar. Toplamların eşit olmasını beklemeden kapsamı, metriği ve tarihleri eşleştirin.',
        ),
      ],
    },
    {
      id: 'repair-the-report-rule',
      title: copy(
        'Repair the rule that excludes the evidence',
        'Corrige la regla que excluye los datos',
        'Veriyi dışlayan kuralı düzeltin',
      ),
      paragraphs: [
        copy(
          'If your question is simply how much traffic the default AI Assistant channel records, use that channel with session dimensions. If you need a maintained list of particular assistant sources, inspect those source values across mediums. Retain the medium in the output so the classification remains visible. Do not broaden the definition to every referral.',
          'Si solo necesitas saber cuánto tráfico registra el canal predeterminado Asistente de IA, úsalo con dimensiones de sesión. Si necesitas una lista mantenida de fuentes de asistentes concretos, inspecciona esos valores de fuente en todos los medios. Conserva el medio en el resultado para que la clasificación siga visible. No amplíes la definición a todas las referencias.',
          'Sorunuz yalnızca varsayılan Yapay Zekâ Asistanı kanalının ne kadar trafik kaydettiğiyse bu kanalı oturum boyutlarıyla kullanın. Belirli asistan kaynaklarının bakımı yapılan bir listesine ihtiyacınız varsa bu kaynak değerlerini tüm aracılarda inceleyin. Sınıflandırmanın görünür kalması için aracı alanını çıktıda koruyun. Tanımı bütün yönlendirmeleri kapsayacak şekilde genişletmeyin.',
        ),
        copy(
          'For a custom group, check both the matching conditions and their order. [Google’s custom-channel instructions](https://support.google.com/analytics/answer/13051316?hl=en) place the custom assistant channel ahead of Referral so matching traffic is classified there first. Test known included and excluded sources before replacing a shared report. Keep the default channel available as a separate comparison.',
          'En un grupo personalizado, comprueba las condiciones y su orden. Las [instrucciones de Google para canales personalizados](https://support.google.com/analytics/answer/13051316?hl=en) sitúan el canal de asistentes antes de Referencia para clasificar allí primero el tráfico coincidente. Prueba fuentes que deban incluirse y excluirse antes de sustituir un informe compartido. Conserva el canal predeterminado como comparación independiente.',
          'Özel bir grupta hem eşleşme koşullarını hem sıralarını kontrol edin. [Google’ın özel kanal talimatları](https://support.google.com/analytics/answer/13051316?hl=en), eşleşen trafiğin önce orada sınıflandırılması için özel asistan kanalını Yönlendirme kanalının önüne yerleştirir. Paylaşılan raporu değiştirmeden önce dahil edilmesi ve dışlanması gereken bilinen kaynakları sınayın. Varsayılan kanalı ayrı bir karşılaştırma olarak koruyun.',
        ),
      ],
      example: {
        title: copy(
          'Illustrative example: a filter hides twelve sessions',
          'Ejemplo ilustrativo: un filtro oculta doce sesiones',
          'Temsili örnek: filtre on iki oturumu gizliyor',
        ),
        text: copy(
          'A fictional report counts only chatgpt.com / referral and shows zero. For the same dates, Traffic acquisition contains twelve sessions under chatgpt.com / ai-assistant. Removing the obsolete medium restriction from the report copy reveals those twelve. The team reports a corrected filter, not twelve newly acquired visits. These invented figures illustrate the check; they are not Citevia results.',
          'Un informe ficticio solo cuenta chatgpt.com / referral y muestra cero. Para las mismas fechas, Adquisición de tráfico contiene doce sesiones con chatgpt.com / ai-assistant. Al quitar la restricción de medio obsoleta de la copia, aparecen esas doce. El equipo informa de un filtro corregido, no de doce visitas nuevas. Estas cifras inventadas ilustran la comprobación; no son resultados de Citevia.',
          'Kurgusal bir rapor yalnızca chatgpt.com / referral değerini sayıyor ve sıfır gösteriyor. Aynı tarihlerde Trafik edinme raporunda chatgpt.com / ai-assistant altında on iki oturum var. Rapor kopyasındaki eski aracı kısıtlaması kaldırılınca bu on iki oturum görünüyor. Ekip on iki yeni ziyaret kazanıldığını değil, filtrenin düzeltildiğini bildiriyor. Bu uydurma sayılar kontrolü açıklar; Citevia sonucu değildir.',
        ),
      },
    },
    {
      id: 'leave-unknown-sources-unknown',
      title: copy(
        'Leave an unproven source unresolved',
        'Deja sin resolver una fuente no demostrada',
        'Kanıtlanmamış kaynağı belirsiz bırakın',
      ),
      paragraphs: [
        copy(
          'If the expected source is absent from the reference report too, changing a filter has not found the visits. [Google’s Direct-traffic guidance](https://support.google.com/analytics/answer/15258820?hl=en) explains that missing source information can produce (direct) / (none). That label does not identify an assistant. A rise in Direct is not enough evidence to reassign those sessions.',
          'Si la fuente esperada tampoco aparece en el informe de referencia, cambiar un filtro no ha localizado las visitas. La [guía de Google sobre tráfico directo](https://support.google.com/analytics/answer/15258820?hl=en) explica que la falta de información de origen puede producir (direct) / (none). Esa etiqueta no identifica un asistente. Una subida del tráfico directo no basta para reasignar esas sesiones.',
          'Beklenen kaynak referans raporunda da yoksa filtre değişikliği ziyaretleri bulmuş değildir. [Google’ın doğrudan trafik rehberi](https://support.google.com/analytics/answer/15258820?hl=en), eksik kaynak bilgisinin (direct) / (none) sonucuna yol açabileceğini açıklar. Bu etiket bir asistanı tanımlamaz. Doğrudan trafikteki artış, bu oturumları yeniden atamak için yeterli kanıt değildir.',
        ),
        copy(
          'Ask the measurement owner to inspect one reproducible journey: the original link, redirects, final URL and collection behavior under the visitor’s consent choice. Preserve that evidence with a timestamp. Treat a missing referral signal, an unrecorded visit and an excluded report row as different findings. A rule can regroup recorded data; it cannot reconstruct a source that was never captured.',
          'Pide al responsable de medición que inspeccione un recorrido reproducible: enlace original, redirecciones, URL final y comportamiento de recogida según el consentimiento del visitante. Guarda las pruebas con fecha y hora. Distingue entre referencia ausente, visita no registrada y fila excluida del informe. Una regla puede reagrupar datos registrados; no reconstruye una fuente que nunca se captó.',
          'Ölçüm sorumlusundan tekrarlanabilir bir yolculuğu incelemesini isteyin: özgün bağlantı, yönlendirmeler, son URL ve ziyaretçinin izin tercihine göre veri toplama davranışı. Kanıtı zaman damgasıyla saklayın. Eksik yönlendirme sinyalini, kaydedilmemiş ziyareti ve rapordan dışlanan satırı ayrı bulgular olarak ele alın. Kural kayıtlı veriyi yeniden gruplar; hiç yakalanmamış kaynağı yeniden oluşturamaz.',
        ),
      ],
    },
    {
      id: 'verify-the-saved-report',
      title: copy(
        'Verify the saved report before announcing recovery',
        'Verifica el informe guardado antes de anunciar una recuperación',
        'Düzelme bildirmeden kaydedilmiş raporu doğrulayın',
      ),
      paragraphs: [
        copy(
          'Reopen the saved report and its next export. Use the same completed period for the acceptance check, then inspect a second period. Our [guide to AI referrals and qualified inquiries](/blog/ai-referrals-to-qualified-inquiries) covers the later business handoff. This repair is complete when the report applies its stated definition correctly, even if the business outcome is unchanged.',
          'Vuelve a abrir el informe guardado y su siguiente exportación. Usa el mismo periodo completo para comprobar la corrección y después inspecciona otro periodo. Nuestra [guía de referencias de IA y consultas cualificadas](/blog/ai-referrals-to-qualified-inquiries) explica el paso posterior hacia oportunidades comerciales. La reparación termina cuando el informe aplica correctamente su definición, aunque el resultado comercial no cambie.',
          'Kaydedilen raporu ve sonraki dışa aktarımını yeniden açın. Kabul kontrolünde aynı tamamlanmış dönemi kullanın, ardından ikinci bir dönemi inceleyin. [Yapay zekâ yönlendirmeleri ve nitelikli talepler rehberimiz](/blog/ai-referrals-to-qualified-inquiries) sonraki ticari süreci ele alır. İş sonucu değişmese bile rapor belirtilen tanımı doğru uyguladığında onarım tamamlanır.',
        ),
      ],
      bullets: [
        copy(
          'Reconciliation: expected source rows appear, unrelated referrals stay excluded and overlapping totals are not added together.',
          'Conciliación: aparecen las fuentes esperadas, las referencias ajenas quedan fuera y no se suman totales que se solapan.',
          'Mutabakat: beklenen kaynak satırları görünür, ilgisiz yönlendirmeler dışarıda kalır ve örtüşen toplamlar birbirine eklenmez.',
        ),
        copy(
          'Reproducibility: save the dates, session dimensions, metric, source list and exact filter version with the export.',
          'Reproducibilidad: guarda fechas, dimensiones de sesión, métrica, lista de fuentes y versión exacta del filtro con la exportación.',
          'Tekrarlanabilirlik: tarihleri, oturum boyutlarını, metriği, kaynak listesini ve filtrenin tam sürümünü dışa aktarımla saklayın.',
        ),
        copy(
          'Communication: annotate the reporting correction date and recalculate comparable history before describing a trend.',
          'Comunicación: anota la fecha de corrección del informe y recalcula el historial comparable antes de describir una tendencia.',
          'İletişim: rapor düzeltmesinin tarihini not edin ve bir eğilim anlatmadan önce karşılaştırılabilir geçmişi yeniden hesaplayın.',
        ),
      ],
    },
    {
      id: 'report-the-remaining-limits',
      title: copy(
        'Keep the remaining limits in the report',
        'Mantén las limitaciones visibles en el informe',
        'Kalan sınırları raporda görünür tutun',
      ),
      paragraphs: [
        copy(
          'The AI Assistant channel excludes Google AI Overviews and AI Mode; Google places those search visits in Organic Search. Use our [Search Console AI-report guide](/blog/search-console-ai-report) for that separate evidence. Citevia’s [reporting and analytics service](/services/geo-reporting-and-analytics) can help define repeatable checks. A repaired chart establishes a reporting correction, not a gain in citations or proof that an SEO change caused more visits.',
          'El canal Asistente de IA excluye las Vistas creadas con IA y el Modo IA de Google; Google sitúa esas visitas en Búsqueda orgánica. Consulta nuestra [guía del informe de IA de Search Console](/blog/search-console-ai-report) para esas pruebas independientes. El [servicio de informes y analítica de Citevia](/services/geo-reporting-and-analytics) puede ayudar a definir comprobaciones repetibles. Un gráfico reparado demuestra una corrección del informe, no más citas ni que un cambio SEO haya causado más visitas.',
          'Yapay Zekâ Asistanı kanalı, Google Yapay Zekâ Bakışı ve Yapay Zekâ Modu’nu dışarıda bırakır; Google bu arama ziyaretlerini Organik Arama altında sınıflandırır. Bu ayrı kanıt için [Search Console yapay zekâ raporu rehberimize](/blog/search-console-ai-report) bakın. Citevia’nın [raporlama ve analitik hizmeti](/services/geo-reporting-and-analytics), tekrarlanabilir kontroller tanımlamaya yardımcı olabilir. Düzeltilen grafik, rapor düzeltmesini gösterir; atıf artışını veya bir SEO değişikliğinin daha fazla ziyarete neden olduğunu kanıtlamaz.',
        ),
      ],
    },
  ],
  faq: {
    title: copy(
      'Questions about missing AI traffic in GA4',
      'Preguntas sobre el tráfico de IA ausente en GA4',
      'GA4’te eksik yapay zekâ trafiği hakkında sorular',
    ),
    items: [
      {
        question: copy(
          'Do I need to install another tag to see the AI Assistant channel?',
          '¿Necesito instalar otra etiqueta para ver el canal Asistente de IA?',
          'Yapay Zekâ Asistanı kanalını görmek için başka bir etiket yüklemem gerekir mi?',
        ),
        answer: copy(
          'Google documents it as part of the default channel group. First check the existing property and recorded session sources. A missing row alone is not a reason to add another tag. Investigate collection separately if the expected visits are absent from the underlying reports too.',
          'Google lo documenta como parte del grupo de canales predeterminado. Primero comprueba la propiedad existente y las fuentes de sesión registradas. Una fila ausente no justifica por sí sola añadir otra etiqueta. Investiga la recogida por separado si las visitas esperadas tampoco aparecen en los informes de base.',
          'Google bu kanalı varsayılan kanal grubunun parçası olarak belgeler. Önce mevcut mülkü ve kaydedilmiş oturum kaynaklarını kontrol edin. Tek başına eksik satır başka bir etiket ekleme gerekçesi değildir. Beklenen ziyaretler temel raporlarda da yoksa veri toplamayı ayrıca araştırın.',
        ),
      },
      {
        question: copy(
          'Can a custom channel group repair historical reports?',
          '¿Puede un grupo personalizado corregir informes históricos?',
          'Özel kanal grubu geçmiş raporları düzeltebilir mi?',
        ),
        answer: copy(
          'Google says custom groups can apply retroactively to reports. They regroup available records under your rules; they do not recover uncollected visits or missing sources. Preserve the old export, rerun the same dates and label the revised definition before comparing periods.',
          'Google indica que los grupos personalizados pueden aplicarse retroactivamente a los informes. Reagrupan los registros disponibles según tus reglas; no recuperan visitas no recogidas ni fuentes ausentes. Conserva la exportación anterior, repite las mismas fechas y etiqueta la definición revisada antes de comparar periodos.',
          'Google, özel grupların raporlara geriye dönük uygulanabileceğini belirtir. Bunlar mevcut kayıtları kurallarınıza göre yeniden gruplar; toplanmamış ziyaretleri veya eksik kaynakları kurtarmaz. Eski dışa aktarımı koruyun, aynı tarihleri yeniden çalıştırın ve dönemleri karşılaştırmadan önce değişen tanımı belirtin.',
        ),
      },
      {
        question: copy(
          'Should I add the custom AI total to the default AI Assistant total?',
          '¿Debo sumar el total de IA personalizado al del canal predeterminado?',
          'Özel yapay zekâ toplamını varsayılan asistan toplamına eklemeli miyim?',
        ),
        answer: copy(
          'No. The two definitions may include the same sessions. Compare their source rows and explain the difference in coverage. Choose one stated definition for the headline total, retaining the other as a diagnostic view rather than counting overlapping visits twice.',
          'No. Las dos definiciones pueden incluir las mismas sesiones. Compara sus filas de fuentes y explica la diferencia de cobertura. Elige una definición explícita para el total principal y conserva la otra como vista de diagnóstico, sin contar dos veces las visitas coincidentes.',
          'Hayır. İki tanım aynı oturumları içerebilir. Kaynak satırlarını karşılaştırıp kapsamdaki farkı açıklayın. Ana toplam için açıkça belirtilmiş tek bir tanım seçin; örtüşen ziyaretleri iki kez saymak yerine diğerini tanı görünümü olarak tutun.',
        ),
      },
      {
        question: copy(
          'Can I recover an assistant source from a rise in Direct traffic?',
          '¿Puedo recuperar la fuente de un asistente a partir de una subida del tráfico directo?',
          'Doğrudan trafik artışından bir asistan kaynağını belirleyebilir miyim?',
        ),
        answer: copy(
          'The increase alone cannot identify the source. Investigate specific journeys and keep any self-reported discovery answer separate from analytics attribution. If no reliable source evidence remains, report the uncertainty. A broad matching rule cannot turn an unknown source into a verified assistant visit.',
          'La subida por sí sola no identifica la fuente. Investiga recorridos concretos y separa cualquier respuesta del visitante sobre cómo te descubrió de la atribución analítica. Si no quedan pruebas fiables del origen, informa de la incertidumbre. Una regla amplia no convierte una fuente desconocida en una visita de asistente verificada.',
          'Artış tek başına kaynağı belirlemez. Belirli yolculukları inceleyin ve ziyaretçinin sizi nasıl bulduğuna dair yanıtını analiz ilişkilendirmesinden ayrı tutun. Güvenilir kaynak kanıtı kalmamışsa belirsizliği bildirin. Geniş bir eşleştirme kuralı, bilinmeyen kaynağı doğrulanmış asistan ziyaretine dönüştürmez.',
        ),
      },
      {
        question: copy(
          'What if the repaired report still shows fewer sessions?',
          '¿Y si el informe corregido sigue mostrando menos sesiones?',
          'Düzeltilen rapor hâlâ daha az oturum gösteriyorsa ne yapmalıyım?',
        ),
        answer: copy(
          'Keep the remaining decline open. Check matching dates, scope, source coverage and known collection changes, then review the affected landing pages. A corrected filter explains only the rows it previously excluded. Do not assume it explains the entire trend or proves a change in AI recommendations.',
          'Deja abierta la caída restante. Comprueba fechas, ámbito, cobertura de fuentes y cambios conocidos de recogida; después revisa las páginas de entrada afectadas. El filtro corregido solo explica las filas que excluía. No supongas que explica toda la tendencia ni que demuestra un cambio en las recomendaciones de IA.',
          'Kalan düşüşü açık bir araştırma konusu olarak bırakın. Tarihleri, kapsamı, kaynak kapsamını ve bilinen veri toplama değişikliklerini kontrol edin; ardından etkilenen açılış sayfalarını inceleyin. Düzeltilmiş filtre yalnızca önceden dışladığı satırları açıklar. Tüm eğilimi açıkladığını veya yapay zekâ önerilerinde değişiklik kanıtladığını varsaymayın.',
        ),
      },
    ],
  },
  translations,
};

copy(
  `${missingAiTraffic.seoTitle} | Citevia`,
  `${translations.es[missingAiTraffic.seoTitle]} | Citevia`,
  `${translations.tr[missingAiTraffic.seoTitle]} | Citevia`,
);
export const missingAiTrafficTranslations = translations;
export const missingAiTrafficFragments = fragments;
