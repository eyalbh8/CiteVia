import { createArticleCopy } from '../i18n/article-copy.js';

const { copy, translations, fragments } = createArticleCopy();

export const surveyMethodology = {
  slug: 'survey-methodology-ai-search',
  category: 'CONTENT',
  published: '2026-12-04',
  updated: '2026-12-04',
  relatedService: 'content-creation',
  title: copy(
    'Survey methodology for AI search: what your numbers mean',
    'Metodología de encuestas para la búsqueda con IA: qué dicen tus cifras',
    'Yapay zekâ araması için anket metodolojisi: sayılarınız ne anlatıyor?',
  ),
  seoTitle: copy(
    'Survey Methodology for AI Search',
    'Metodología de encuestas para la búsqueda con IA',
    'Yapay Zekâ Araması İçin Anket Metodolojisi',
  ),
  focusKeyphrase: copy('survey methodology', 'metodología de encuestas', 'anket metodolojisi'),
  description: copy(
    'Publish survey methodology that makes your findings useful: explain the sample, question wording and percentage base before promoting research for AI search.',
    'Publica una metodología de encuestas clara: explica la muestra, las preguntas y la base de cada porcentaje antes de difundir tu estudio para búsquedas con IA.',
    'Araştırmanızı yapay zekâ araması için paylaşmadan önce anket metodolojisini açıklayın: örneklemi, soru metinlerini ve yüzdelerin hesaplandığı tabanı belirtin.',
  ),
  takeaway: copy(
    'Useful survey methodology lets readers judge what a finding actually supports. Publish who answered, how you recruited them, when you collected responses and what each percentage counts. Keep important limits beside the headline result. Original research can give buyers useful evidence, but publishing a survey does not guarantee rankings or AI citations.',
    'Una metodología de encuestas útil permite valorar qué respalda realmente un resultado. Publica quién respondió, cómo captaste participantes, cuándo recogiste respuestas y qué cuenta cada porcentaje. Sitúa las limitaciones importantes junto al resultado principal. La investigación propia puede aportar pruebas útiles a los compradores, pero publicar una encuesta no garantiza posiciones ni citas de IA.',
    'Yararlı bir anket metodolojisi, bulgunun gerçekte neyi desteklediğini değerlendirmeyi sağlar. Kimin yanıtladığını, katılımcıları nasıl bulduğunuzu, yanıtları ne zaman topladığınızı ve her yüzdenin neyi saydığını yayımlayın. Önemli sınırlamaları ana bulgunun yanında tutun. Özgün araştırma alıcılara yararlı kanıt sunabilir; ancak anket yayımlamak sıralama veya yapay zekâ atfı garanti etmez.',
  ),
  sections: [
    {
      id: 'choose-a-useful-question',
      title: copy(
        'Start with a decision your audience needs to make',
        'Parte de una decisión que tu público necesite tomar',
        'Hedef kitlenizin vermesi gereken bir kararla başlayın',
      ),
      paragraphs: [
        copy(
          '[A November 30, 2026 SEO discussion about tactics worth testing](https://www.reddit.com/r/SEOorganic/comments/1y8vvdd/30_seo_strategies_im_planning_to_test_for_organic/) includes surveys and original business research among possible investments. The question is practical: what deserves the work? That discussion records uncertainty, not proof that producing proprietary statistics earns AI visibility.',
          '[Un debate de SEO del 30 de noviembre de 2026 sobre tácticas que merece la pena probar](https://www.reddit.com/r/SEOorganic/comments/1y8vvdd/30_seo_strategies_im_planning_to_test_for_organic/) incluye encuestas e investigación empresarial propia entre las posibles inversiones. La duda es práctica: ¿qué merece el esfuerzo? El debate refleja incertidumbre, no demuestra que producir estadísticas propias consiga visibilidad en IA.',
          '[30 Kasım 2026 tarihli, denemeye değer SEO taktikleri tartışması](https://www.reddit.com/r/SEOorganic/comments/1y8vvdd/30_seo_strategies_im_planning_to_test_for_organic/), anketleri ve özgün işletme araştırmalarını olası yatırımlar arasında sayıyor. Soru pratik: hangi çalışma emeğe değer? Bu tartışma belirsizliği gösterir; özel istatistikler üretmenin yapay zekâ görünürlüğü kazandırdığını kanıtlamaz.',
        ),
        copy(
          'Before commissioning a survey, write the decision it will inform. For example, a software supplier might investigate which onboarding tasks customers find difficult. Decide whose experience matters and what action a finding could change. If the only intended outcome is an impressive headline, revise the brief before collecting answers.',
          'Antes de encargar una encuesta, escribe qué decisión ayudará a tomar. Por ejemplo, un proveedor de software podría investigar qué tareas de incorporación resultan difíciles a sus clientes. Decide qué experiencias importan y qué acción podría cambiar un resultado. Si solo buscas un titular llamativo, revisa el encargo antes de recoger respuestas.',
          'Anket yaptırmadan önce hangi kararı destekleyeceğini yazın. Örneğin bir yazılım tedarikçisi, müşterilerin hangi başlangıç işlemlerinde zorlandığını araştırabilir. Kimin deneyiminin önemli olduğunu ve bir bulgunun hangi eylemi değiştirebileceğini belirleyin. Tek amaç çarpıcı bir başlıksa yanıt toplamadan önce araştırma planını gözden geçirin.',
        ),
      ],
    },
    {
      id: 'publish-the-method',
      title: copy(
        'Put survey methodology where readers can check it',
        'Sitúa la metodología de encuestas donde pueda comprobarse',
        'Anket metodolojisini okurun kontrol edebileceği yerde sunun',
      ),
      paragraphs: [
        copy(
          '[AAPOR’s transparency framework](https://aapor.org/standards-and-ethics/transparency-initiative/) calls for disclosure of the sponsor, population, recruitment, collection dates and measurement wording. Openness is not a certificate of research quality. Use those disclosures to make a short method note, with a link to fuller documentation when needed.',
          '[El marco de transparencia de AAPOR](https://aapor.org/standards-and-ethics/transparency-initiative/) pide divulgar patrocinador, población, captación, fechas de recogida y formulación de las mediciones. La transparencia no certifica la calidad de la investigación. Usa esas declaraciones para crear una nota metodológica breve y enlaza documentación más detallada cuando haga falta.',
          '[AAPOR’un şeffaflık çerçevesi](https://aapor.org/standards-and-ethics/transparency-initiative/), destekleyenin, hedef evrenin, katılımcı bulma yönteminin, veri toplama tarihlerinin ve ölçüm ifadelerinin açıklanmasını ister. Açıklık, araştırma kalitesi belgesi değildir. Bu bilgileri kısa bir yöntem notunda sunun; gerektiğinde ayrıntılı belgelere bağlantı verin.',
        ),
        copy(
          'Give one editor responsibility for checking the note against the actual questionnaire and analysis. A useful publication handoff answers these questions:',
          'Encarga a una persona de edición que contraste la nota con el cuestionario y el análisis reales. Una entrega lista para publicar responde a estas preguntas:',
          'Bir editörü, notu gerçek soru formu ve analizle karşılaştırmakla görevlendirin. Yayıma hazır bir teslim şu soruları yanıtlar:',
        ),
      ],
      bullets: [
        copy(
          'Can a reader identify which people the headline describes?',
          '¿Puede el lector identificar a qué personas describe el titular?',
          'Okur, başlığın hangi insanları anlattığını belirleyebiliyor mu?',
        ),
        copy(
          'Does the page distinguish invitations, completed surveys and answers to this particular question?',
          '¿Distingue la página entre invitaciones, encuestas completadas y respuestas a esta pregunta concreta?',
          'Sayfa; davetleri, tamamlanan anketleri ve bu belirli soruya verilen yanıtları ayırıyor mu?',
        ),
        copy(
          'Can someone locate the original question and reproduce the displayed calculation?',
          '¿Puede alguien localizar la pregunta original y reproducir el cálculo mostrado?',
          'Bir kişi özgün soruyu bulup gösterilen hesabı yeniden yapabiliyor mu?',
        ),
        copy(
          'Does every chart caption retain its date, respondent group and important limitation when copied elsewhere?',
          '¿Conserva cada pie de gráfico su fecha, grupo de participantes y limitación importante al copiarlo en otro lugar?',
          'Her grafik açıklaması başka yere kopyalandığında tarihini, katılımcı grubunu ve önemli sınırlamasını koruyor mu?',
        ),
        copy(
          'Is there a named organization responsible for corrections and a stable page for the complete findings?',
          '¿Hay una organización identificada que se responsabilice de las correcciones y una página estable con todos los resultados?',
          'Düzeltmelerden sorumlu, adı belirtilmiş bir kuruluş ve tüm bulgular için kalıcı bir sayfa var mı?',
        ),
      ],
    },
    {
      id: 'keep-the-question-and-base',
      title: copy(
        'Keep question wording and percentage bases intact',
        'Conserva las preguntas y las bases de los porcentajes',
        'Soru metinlerini ve yüzde hesaplama tabanlarını koruyun',
      ),
      paragraphs: [
        copy(
          '[Pew Research Center’s questionnaire guidance](https://www.pewresearch.org/writing-survey-questions/) explains that wording, available choices and question order can affect answers. Publish the exact question and options behind a claim. “Selected training from a list of possible improvements” conveys something different from “said training was their biggest problem.”',
          '[La guía de cuestionarios de Pew Research Center](https://www.pewresearch.org/writing-survey-questions/) explica que la redacción, las opciones disponibles y el orden de las preguntas pueden afectar a las respuestas. Publica la pregunta exacta y sus opciones. «Seleccionó formación de una lista de posibles mejoras» comunica algo distinto de «dijo que la formación era su mayor problema».',
          '[Pew Research Center’ın soru formu rehberi](https://www.pewresearch.org/writing-survey-questions/), ifadelerin, sunulan seçeneklerin ve soru sırasının yanıtları etkileyebileceğini açıklar. İddianın dayandığı soruyu ve seçenekleri aynen yayımlayın. “Olası iyileştirmeler listesinden eğitimi seçti” ifadesi, “en büyük sorununun eğitim olduğunu söyledi” ifadesinden farklı bir anlam taşır.',
        ),
        copy(
          'Define the base for every percentage. [AAPOR’s survey best practices](https://aapor.org/standards-and-ethics/best-practices/) distinguish missing responses from answers such as “none” and explain how weighting changes respondents’ contributions. Label weighted percentages and report the underlying respondent counts. Do not divide a weighted result by an unrelated raw total.',
          'Define la base de cada porcentaje. Las [buenas prácticas de encuestas de AAPOR](https://aapor.org/standards-and-ethics/best-practices/) distinguen las respuestas ausentes de opciones como «ninguna» y explican cómo la ponderación modifica la aportación de cada participante. Identifica los porcentajes ponderados e indica el número real de participantes. No dividas un resultado ponderado entre un total bruto ajeno.',
          'Her yüzdenin hesaplama tabanını tanımlayın. [AAPOR’un anket uygulama rehberi](https://aapor.org/standards-and-ethics/best-practices/), eksik yanıtları “hiçbiri” gibi yanıtlardan ayırır ve ağırlıklandırmanın katılımcıların katkısını nasıl değiştirdiğini açıklar. Ağırlıklandırılmış yüzdeleri belirtin ve gerçek katılımcı sayılarını verin. Ağırlıklı bir sonucu ilgisiz bir ham toplama bölmeyin.',
        ),
      ],
      example: {
        title: copy(
          'Illustrative example: 60% of whom?',
          'Ejemplo ilustrativo: ¿el 60 % de quiénes?',
          'Örnek senaryo: kimlerin %60’ı?',
        ),
        text: copy(
          'A fictional supplier receives 48 customer surveys. Only 40 people answer an optional question asking which onboarding improvements they would welcome; respondents may select several options. Of those 40, 24 choose training. The defensible result is “24 of 40 customers answering this question selected training (60%).” It is not “60% of the market needs training.” The eight missing answers stay visible, and the supplier publishes the full question and options. These invented numbers illustrate the calculation; they are not Citevia research.',
          'Un proveedor ficticio recibe 48 encuestas de clientes. Solo 40 personas responden a una pregunta opcional sobre qué mejoras de incorporación agradecerían; pueden seleccionar varias opciones. De esas 40, 24 eligen formación. El resultado defendible es «24 de los 40 clientes que respondieron a esta pregunta seleccionaron formación (60 %)». No es «el 60 % del mercado necesita formación». Las ocho respuestas ausentes siguen visibles y el proveedor publica la pregunta completa con sus opciones. Son cifras inventadas para ilustrar el cálculo, no una investigación de Citevia.',
          'Kurgusal bir tedarikçi 48 müşteri anketi alır. Yalnızca 40 kişi, başlangıç sürecinde hangi iyileştirmeleri isteyeceğini soran isteğe bağlı soruyu yanıtlar; birden fazla seçenek seçilebilir. Bu 40 kişiden 24’ü eğitimi seçer. Savunulabilir sonuç şudur: “Bu soruyu yanıtlayan 40 müşteriden 24’ü eğitimi seçti (%60).” Sonuç, “Pazarın %60’ının eğitime ihtiyacı var” değildir. Sekiz eksik yanıt görünür kalır; tedarikçi tam soruyu ve seçenekleri yayımlar. Bu uydurma sayılar hesabı örnekler; Citevia araştırması değildir.',
        ),
      },
    },
    {
      id: 'check-the-claim',
      title: copy(
        'Separate findings, interpretations and next steps',
        'Separa resultados, interpretaciones y siguientes pasos',
        'Bulguları, yorumları ve sonraki adımları ayırın',
      ),
      paragraphs: [
        copy(
          'For each proposed headline, write three lines: what was observed, what you think it means and what you recommend doing. In the example, choosing training is an observation. Believing that training will reduce cancellations is a hypothesis. Testing a new onboarding session is a proposed action. Keeping these separate prevents a survey from claiming an outcome it never measured.',
          'Para cada titular propuesto, escribe tres líneas: qué se observó, qué crees que significa y qué recomiendas hacer. En el ejemplo, elegir formación es una observación. Creer que reducirá las cancelaciones es una hipótesis. Probar una nueva sesión de incorporación es una acción propuesta. Separarlas evita atribuir a la encuesta un resultado que nunca midió.',
          'Önerilen her başlık için üç satır yazın: ne gözlendi, sizce ne anlama geliyor ve ne yapılmasını öneriyorsunuz? Örnekte eğitimin seçilmesi bir gözlemdir. Eğitimin iptalleri azaltacağı düşüncesi bir hipotezdir. Yeni bir başlangıç oturumunu denemek önerilen bir eylemdir. Bunları ayırmak, anketin hiç ölçmediği bir sonucu kanıtlıyormuş gibi sunulmasını önler.',
        ),
        copy(
          'Ask a reviewer outside the project to read only the headline, chart and caption. Have them describe who was surveyed and what the result proves. If they infer a whole-market conclusion from a customer sample, narrow the headline. Use our [guide to clear claims and supporting evidence](/blog/anatomy-of-a-citable-page) for the surrounding page structure.',
          'Pide a alguien ajeno al proyecto que lea solo el titular, el gráfico y su pie. Que describa a quién se encuestó y qué demuestra el resultado. Si deduce una conclusión sobre todo el mercado a partir de una muestra de clientes, acota el titular. Usa nuestra [guía de afirmaciones claras y pruebas de apoyo](/blog/anatomy-of-a-citable-page) para organizar el resto de la página.',
          'Proje dışından bir incelemecinin yalnızca başlığı, grafiği ve açıklamasını okumasını sağlayın. Kimlerin ankete katıldığını ve sonucun neyi kanıtladığını anlatmasını isteyin. Müşteri örnekleminden tüm pazara ilişkin sonuç çıkarıyorsa başlığı daraltın. Sayfanın geri kalanını düzenlemek için [açık iddialar ve destekleyici kanıtlar rehberimizi](/blog/anatomy-of-a-citable-page) kullanın.',
        ),
      ],
    },
    {
      id: 'release-and-maintain',
      title: copy(
        'Publish a usable research page and maintain it',
        'Publica una página de investigación útil y mantenla',
        'Kullanışlı bir araştırma sayfası yayımlayın ve güncel tutun',
      ),
      paragraphs: [
        copy(
          'Place the main findings, method note and limitations in readable page text. Link charts to their supporting explanation. If you also offer a downloadable report, our [PDF publishing guide](/blog/pdf-seo-ai-search) explains how to keep the web summary and document consistent. Provide a clear correction route and record substantive changes without disguising the original field dates.',
          'Incluye resultados principales, nota metodológica y limitaciones en texto legible en la página. Enlaza los gráficos con su explicación. Si también ofreces un informe descargable, nuestra [guía para publicar PDF](/blog/pdf-seo-ai-search) explica cómo mantener la coherencia entre el resumen web y el documento. Facilita una vía de corrección y registra cambios sustanciales sin ocultar las fechas originales del trabajo de campo.',
          'Ana bulguları, yöntem notunu ve sınırlamaları sayfada okunabilir metin olarak sunun. Grafikleri destekleyici açıklamalara bağlayın. İndirilebilir rapor da sunuyorsanız [PDF yayımlama rehberimiz](/blog/pdf-seo-ai-search), web özetiyle belgeyi tutarlı tutmayı açıklar. Düzeltme için açık bir iletişim yolu sağlayın ve önemli değişiklikleri özgün veri toplama tarihlerini gizlemeden kaydedin.',
        ),
        copy(
          '[Google’s AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) lists indexing and snippet eligibility among its requirements for supporting pages. Meeting those requirements does not guarantee selection. Judge the research first by whether it helps a reader make a better decision; treat any later search exposure as an outcome to observe, not a promised return.',
          '[La guía de Google sobre búsqueda con IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) incluye la indexación y la aptitud para mostrar un fragmento entre los requisitos de las páginas de apoyo. Cumplirlos no garantiza su selección. Valora primero si el estudio ayuda a decidir mejor; considera la exposición posterior en buscadores un resultado que observar, no un rendimiento prometido.',
          '[Google’ın yapay zekâ araması rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), destekleyici sayfalar için gereklilikler arasında dizine eklenmeyi ve arama snippet’i göstermeye uygunluğu sayar. Bunları karşılamak seçilmeyi garanti etmez. Araştırmayı önce okurun daha iyi karar vermesine yardım edip etmediğine göre değerlendirin; sonraki arama görünürlüğünü vaat edilen getiri değil, gözlemlenecek bir sonuç olarak ele alın.',
        ),
      ],
    },
  ],
  faq: {
    title: copy(
      'Survey publishing questions',
      'Preguntas sobre la publicación de encuestas',
      'Anket yayımlama hakkında sorular',
    ),
    items: [
      {
        question: copy(
          'Is a small customer survey worth publishing?',
          '¿Merece la pena publicar una encuesta pequeña a clientes?',
          'Küçük bir müşteri anketi yayımlamaya değer mi?',
        ),
        answer: copy(
          'Yes, if its limited scope still helps readers. Show counts and describe the responding group precisely. A small exploratory study can suggest questions to investigate; it cannot establish a market-wide conclusion merely by adding percentages. Choose the claim to match the evidence, not a target headline.',
          'Sí, si su alcance limitado sigue siendo útil. Muestra los recuentos y describe con precisión al grupo que respondió. Un estudio exploratorio pequeño puede sugerir cuestiones que investigar; añadir porcentajes no basta para establecer conclusiones sobre todo el mercado. Ajusta la afirmación a las pruebas, no a un titular deseado.',
          'Sınırlı kapsamı okura yine de yarar sağlıyorsa evet. Sayıları gösterin ve yanıtlayan grubu açıkça tanımlayın. Küçük bir keşif çalışması araştırılacak sorular önerebilir; yalnızca yüzde eklemek tüm pazara ilişkin sonuç çıkarmayı sağlamaz. İddiayı hedef başlığa değil, kanıta göre seçin.',
        ),
      },
      {
        question: copy(
          'Can an opt-in survey represent all our buyers?',
          '¿Puede una encuesta voluntaria representar a todos nuestros compradores?',
          'Gönüllü katılımlı anket tüm alıcılarımızı temsil edebilir mi?',
        ),
        answer: copy(
          'Do not assume it does. People who choose to respond may differ from those who do not. State how participants were recruited and whom the results describe. A larger response count alone does not remove that selection problem; wider claims need a defensible research design and analysis.',
          'No lo des por hecho. Quienes deciden responder pueden diferir de quienes no lo hacen. Indica cómo se captaron participantes y a quién describen los resultados. Recibir más respuestas no elimina por sí solo ese problema de selección; las afirmaciones más amplias necesitan un diseño y un análisis defendibles.',
          'Bunu varsaymayın. Yanıt vermeyi seçenler, vermeyenlerden farklı olabilir. Katılımcıları nasıl bulduğunuzu ve sonuçların kimleri anlattığını belirtin. Daha fazla yanıt tek başına bu seçim sorununu ortadan kaldırmaz; daha geniş iddialar savunulabilir araştırma tasarımı ve analiz gerektirir.',
        ),
      },
      {
        question: copy(
          'Must we publish individual customer responses?',
          '¿Debemos publicar las respuestas individuales de los clientes?',
          'Müşterilerin bireysel yanıtlarını yayımlamak zorunda mıyız?',
        ),
        answer: copy(
          'A useful public explanation can use aggregate findings, the questionnaire and a method note without identifying customers. Consider whether small groups or quoted comments could identify someone before release. If readers cannot assess a headline without details you cannot responsibly disclose, narrow or withhold that claim.',
          'Una explicación pública útil puede usar resultados agregados, el cuestionario y una nota metodológica sin identificar a clientes. Antes de publicar, valora si los grupos pequeños o las citas permiten identificar a alguien. Si evaluar un titular exige detalles que no puedes divulgar responsablemente, acota o retira esa afirmación.',
          'Yararlı bir açıklama, müşterileri tanımlamadan toplu bulguları, soru formunu ve yöntem notunu kullanabilir. Yayımdan önce küçük grupların veya alıntılanan yorumların birini tanımlayıp tanımlamayacağını değerlendirin. Okur bir başlığı ancak sorumlu biçimde açıklayamayacağınız ayrıntılarla değerlendirebiliyorsa iddiayı daraltın veya yayımlamayın.',
        ),
      },
      {
        question: copy(
          'Can AI-generated answers fill missing survey responses?',
          '¿Pueden las respuestas generadas por IA completar las que faltan?',
          'Yapay zekâ yanıtları eksik anket yanıtlarını tamamlayabilir mi?',
        ),
        answer: copy(
          'Do not present generated answers as additional customer testimony. If AI helps test wording or explore hypotheses, describe that separate activity. Keep observed responses and generated material distinguishable, document any AI role in analysis and have a responsible human check the published claims.',
          'No presentes respuestas generadas como testimonios adicionales de clientes. Si la IA ayuda a probar la redacción o explorar hipótesis, describe esa actividad por separado. Distingue respuestas observadas y material generado, documenta cualquier uso de IA en el análisis y encarga a una persona responsable revisar las afirmaciones publicadas.',
          'Üretilmiş yanıtları ek müşteri ifadeleri olarak sunmayın. Yapay zekâ ifadeleri denemeye veya hipotezleri araştırmaya yardım ediyorsa bu ayrı faaliyeti açıklayın. Gözlenen yanıtlarla üretilmiş malzemeyi ayırt edilebilir tutun, analizdeki yapay zekâ kullanımını belgeleyin ve yayımlanacak iddiaları sorumlu bir kişiye kontrol ettirin.',
        ),
      },
      {
        question: copy(
          'Can we compare results after changing the question?',
          '¿Podemos comparar resultados después de cambiar la pregunta?',
          'Soruyu değiştirdikten sonra sonuçları karşılaştırabilir miyiz?',
        ),
        answer: copy(
          'Flag the change before calling the difference a trend. Review both questionnaires, answer options, respondent groups and collection methods. A changed measure may explain part of the difference. Publish the versions and their limits; avoid a simple year-on-year claim until the comparison is defensible.',
          'Señala el cambio antes de llamar tendencia a la diferencia. Revisa ambos cuestionarios, opciones, grupos de participantes y métodos de recogida. Una medición distinta puede explicar parte de la diferencia. Publica las versiones y sus límites; evita afirmar una evolución interanual hasta poder defender la comparación.',
          'Farkı bir eğilim olarak adlandırmadan önce değişikliği belirtin. Her iki soru formunu, seçenekleri, katılımcı gruplarını ve veri toplama yöntemlerini inceleyin. Ölçümdeki değişiklik farkın bir kısmını açıklayabilir. Sürümleri ve sınırlarını yayımlayın; karşılaştırma savunulabilir olana kadar doğrudan yıllık değişim iddiasından kaçının.',
        ),
      },
    ],
  },
  translations,
};

copy(
  `${surveyMethodology.seoTitle} | Citevia`,
  `${translations.es[surveyMethodology.seoTitle]} | Citevia`,
  `${translations.tr[surveyMethodology.seoTitle]} | Citevia`,
);
export const surveyMethodologyTranslations = translations;
export const surveyMethodologyFragments = fragments;
