
import { ArticleContent, Language } from './types';

export const translations: Record<Language, ArticleContent> = {
  FR: {
    badge: "Référence Scientifique 2026",
    title: "Bêta-Alanine",
    subtitle: "Biochimie de la Carnosine et Ergogénie Musculaire",
    intro: "La bêta-alanine est l'unique acide aminé bêta naturellement présent dans le corps humain. Contrairement à l'alpha-alanine, sa position structurelle lui permet de ne pas être incorporée dans les protéines, servant exclusivement de précurseur limitante à la synthèse de la carnosine (bêta-alanyl-L-histidine), le tampon intracellulaire le plus puissant de nos muscles.",
    stat1: { num: "179 mg/kg", label: "Dose de charge cumulative" },
    stat2: { num: "+80%", label: "Hausse carnosine musculaire" },
    stat3: { num: "4.2 min", label: "Gain de temps à l'effort" },
    toc: {
      title: "Sommaire Expert",
      items: {
        definition: "Structure & Synthèse",
        benefits: "Analyses de Performance",
        mechanism: "Physiologie du Tamponnage",
        dosage: "Protocoles Cliniques",
        safety: "Toxicologie & Paresthésie",
        combos: "Synergies Ergogéniques",
        comparison: "Guide d'achat comparatif"
      }
    },
    definition: {
      title: "Structure Moléculaire et Rôle Biologique",
      p1: "La Bêta-Alanine est un acide aminé non-protéinogène. Sa synthèse endogène s'effectue principalement dans le foie. Dans le muscle, elle pénètre via les transporteurs TauT, où elle est liée à l'histidine par la carnosine synthétase. L'histidine étant abondante, la disponibilité de la bêta-alanine est le facteur limitant critique.",
      p2: "Des niveaux élevés de carnosine sont corrélés aux performances dans les sports explosifs. La supplémentation permet de saturez les fibres de Type II (rapides) qui possèdent la plus grande capacité de stockage mais aussi la plus grande production d'ions H+.",
      compoundsTitle: "Propriétés Biochimiques",
      c1: { title: "Chélateur Métallique", desc: "La carnosine lie les métaux lourds et protège contre le stress oxydatif membranaire." },
      c2: { title: "Anti-Glycation", desc: "Prévient la formation de produits de glycation avancée (AGEs) dans les tissus." },
      c3: { title: "Sensibilité Calcium", desc: "Augmente la sensibilité des myofibrilles au calcium pour une contraction plus forte." }
    },
    fiberSection: {
      title: "Focus : Fibres de Type II",
      desc: "La carnosine se concentre sélectivement dans les fibres à contraction rapide. Ce sont ces fibres qui génèrent le plus de lactate lors d'un effort maximal. En augmentant les stocks, vous étendez la durée de vie de votre force explosive."
    },
    taurineSection: {
      title: "L'interaction avec la Taurine",
      desc: "La Bêta-Alanine et la Taurine partagent le même transporteur (TauT). À des doses chroniques très élevées, une compétition peut s'installer. Pour un usage supérieur à 12 semaines, nous recommandons une supplémentation croisée pour éviter tout épuisement des stocks de taurine."
    },
    vegeSection: {
      title: "Indispensable pour Végétariens",
      desc: "La carnosine se trouve exclusivement dans les tissus animaux. Les végétariens et vegans ont des taux de carnosine musculaire 50% plus bas que la moyenne. La supplémentation est ici une stratégie de santé globale autant que de performance."
    },
    ad1: {
      badge: "PURETÉ MAXIMALE",
      title: "Bêta-Alanine <span>Micronisée Pure</span>",
      benefits: ["Zéro additif, 100% pure", "Absorption rapide", "Format économique 500g"],
      cta: "Découvrir la Poudre",
      disclaimer: "Grade Pharmaceutique certifié",
      img: "https://images.unsplash.com/photo-1593073196024-500b407e3727?w=400&q=80",
      url: "#"
    },
    benefits: {
      title: "Méta-Analyse des Bénéfices Athlétiques",
      intro: "L'efficacité de la bêta-alanine a été validée par plus de 100 études cliniques, avec un effet ergogénique maximal pour les exercices de haute intensité.",
      b1: { title: "Seuil Lactique", desc: "Décale l'accumulation d'ions H+, permettant de maintenir une intensité élevée 15-20% plus longtemps." },
      b2: { title: "Puissance Anaérobie", desc: "Amélioration significative de la puissance moyenne lors de sprints répétés ou séries lourdes." },
      b3: { title: "Récupération", desc: "Accélère la restauration du pH intracellulaire entre les efforts explosifs." },
      b4: { title: "Volume de Travail", desc: "Augmentation de la charge totale soulevée par séance (+12% en moyenne)." }
    },
    ad2: {
      badge: "BOOSTER INTENSE",
      title: "Pre-Workout <span>Elite Carno-Max</span>",
      benefits: ["Synergie Citrulline + Créatine", "Caféine à libération lente", "Focus mental laser"],
      cta: "Optimiser ma Séance",
      disclaimer: "Formule utilisée par les Pro-Athlètes",
      img: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=400&q=80",
      url: "#"
    },
    dosage: {
      title: "Protocoles de Dosage",
      intro: "La stratégie repose sur la dose cumulée plutôt que sur une prise aiguë unique.",
      d1: { title: "Charge Intensive", value: "6.4 g/jour", desc: "Phase de charge rapide (4-6 semaines)" },
      d3: { title: "Maintenance", value: "1.2 - 2.0 g/jour", desc: "Après saturation (Usage long terme)" },
      timingTitle: "Timing & Optimisation",
      t1: { icon: "⚡", label: "Pré-workout", text: "Effet boost psychologique immédiat via la paresthésie." },
      t2: { icon: "🍽️", label: "Avec Repas", text: "L'insuline facilite le transport de la bêta-alanine vers le muscle." },
      t3: { icon: "💊", label: "Fractionnement", text: "ESSENTIEL : Diviser en doses de 1.6g toutes les 3h pour limiter les picotements." },
      tip: "Astuce : Ingerer avec 30-50g de glucides pour maximiser l'absorption."
    },
    combos: {
      title: "Synergies Ergogéniques",
      c1: { badge: "Puissance", title: "Créatine Monohydrate", desc: "Double effet tampon : la créatine pour l'ATP, la bêta-alanine pour le pH." },
      c2: { badge: "Focus", title: "Caféine Anhydre", desc: "Améliore la tolérance à la douleur induite par l'effort intense." },
      c3: { badge: "Équilibre", title: "L-Taurine", desc: "Évite l'épuisement des transporteurs partagés lors d'un usage chronique." },
      c4: { badge: "Alcalinité", title: "Bicarbonate de Sodium", desc: "Tamponne le sang pendant que la carnosine tamponne le muscle." }
    },
    faq: {
      title: "FAQ & Guide SEO Bêta-Alanine",
      items: [
        { q: "Pourquoi ma peau picote-t-elle ?", a: "C'est la paresthésie, une réaction bénigne des récepteurs nerveux. Elle disparaît généralement en 60 minutes. Ce n'est ni allergique ni dangereux." },
        { q: "Est-ce que la bêta-alanine aide à perdre du gras ?", a: "Indirectement oui. En augmentant votre volume de travail et l'intensité de vos séances, vous brûlez plus de calories par heure de sport." },
        { q: "Peut-on mélanger Créatine et Bêta-Alanine ?", a: "Absolument. C'est le combo 'Gold Standard'. La créatine gère l'énergie anaérobie alactique, tandis que la bêta-alanine gère l'acidité anaérobie lactique." },
        { q: "Est-ce dangereux pour les reins ?", a: "Aucune étude sur des sujets sains n'a montré de toxicité rénale ou hépatique. C'est l'un des suppléments les plus sûrs du marché." },
        { q: "Combien de temps avant de voir des résultats ?", a: "La saturation musculaire prend 4 à 6 semaines selon la dose. L'effet n'est pas immédiat comme la caféine, il est cumulatif." }
      ]
    },
    ad3: {
      badge: "CONFORT TOTAL",
      title: "Bêta-Alanine <span>SR (Sustained Release)</span>",
      benefits: ["Zéro picotements (paresthésie)", "Libération sur 8 heures", "Idéal pour estomacs sensibles"],
      cta: "Essayer la Libération Prolongée",
      disclaimer: "Technologie Brevetée sans effets secondaires",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
      url: "#"
    },
    comparison: {
      title: "Comparatif des Solutions 2026",
      subtitle: "Trouvez le format idéal pour vos performances musculaires",
      headers: ["Format", "Cible", "Pureté", "Paresthésie", "Amazon"],
      products: [
        { name: "Poudre Pure", target: "Économie & Pureté", purity: "100%", sideEffects: "Élevé", price: "Découvrir" },
        { name: "Performance Blend", target: "Force & Pump", purity: "Complex", sideEffects: "Moyen", price: "Découvrir" },
        { name: "Gélules SR", target: "Zéro Inconfort", purity: "95%+", sideEffects: "Nulo", price: "Découvrir" }
      ]
    },
    footer: {
      readingTime: "15 minutes",
      updated: "Mars 2026",
      disclaimer: "AVERTISSEMENT MÉDICAL : Les informations présentées ici ne constituent pas une prescription. Consultez un professionnel de santé avant toute supplémentation, surtout en cas d'insuffisance rénale ou de traitement médical lourd."
    },
    research: {
      title: "Index des Études Cliniques",
      intro: "Références majeures ayant établi les fondements de la supplémentation moderne.",
      items: [
        { title: "Influence de la carnosine sur l'exercice", source: "Harris et al., Amino Acids", link: "#" },
        { title: "Bêta-alanine et endurance musculaire", source: "Hill et al., Amino Acids", link: "#" },
        { title: "Méta-analyse : Analyse du seuil anaérobie", source: "Saunders et al., BJSM", link: "#" }
      ]
    }
  },
  EN: {
    badge: "2026 Scientific Reference",
    title: "Beta-Alanine",
    subtitle: "Carnosine Biochemistry & Muscle Ergogenics",
    intro: "Beta-alanine is the only naturally occurring beta-amino acid in the human body. Unlike alpha-alanine, its structure prevents it from being incorporated into proteins, serving exclusively as the rate-limiting precursor to carnosine synthesis, the most powerful intracellular buffer in our muscles.",
    stat1: { num: "179 mg/kg", label: "Cumulative loading dose" },
    stat2: { num: "+80%", label: "Muscle carnosine increase" },
    stat3: { num: "4.2 min", label: "Time-to-exhaustion gain" },
    toc: {
      title: "Expert Summary",
      items: {
        definition: "Structure & Synthesis",
        benefits: "Performance Analysis",
        mechanism: "Buffering Physiology",
        dosage: "Clinical Protocols",
        safety: "Toxicology & Paresthesia",
        combos: "Ergogenic Synergies",
        comparison: "Product Comparison Guide"
      }
    },
    definition: {
      title: "Molecular Structure & Biological Role",
      p1: "Beta-alanine is a non-proteinogenic amino acid. Endogenous synthesis happens in the liver. In muscle, it enters via TauT transporters, where it is bonded to histidine by carnosine synthetase. Histidine is abundant, so beta-alanine availability is the critical limiting factor.",
      p2: "High carnosine levels correlate with performance in explosive sports. Supplementation allows for saturation of Type II (fast-twitch) fibers, which have the highest storage capacity but also produce the most H+ ions.",
      compoundsTitle: "Biochemical Properties",
      c1: { title: "Metal Chelator", desc: "Carnosine binds heavy metals and protects against membrane oxidative stress." },
      c2: { title: "Anti-Glycation", desc: "Prevents the formation of Advanced Glycation End-products (AGEs)." },
      c3: { title: "Calcium Sensitivity", desc: "Increases myofibril sensitivity to calcium for stronger contractions." }
    },
    fiberSection: {
      title: "Focus: Type II Fibers",
      desc: "Carnosine selectively concentrates in fast-twitch fibers. These fibers generate the most lactate during maximal effort. By increasing stores, you extend the life of your explosive power."
    },
    taurineSection: {
      title: "Taurine Interaction",
      desc: "Beta-alanine and Taurine share the same transporter (TauT). At chronic high doses, competition occurs. For use over 12 weeks, we recommend cross-supplementation to avoid taurine depletion."
    },
    vegeSection: {
      title: "Essential for Vegetarians",
      desc: "Carnosine is exclusively found in animal tissues. Vegetarians and vegans have 50% lower muscle carnosine levels on average. Supplementation here is a health strategy as much as performance."
    },
    ad1: {
      badge: "AMAZON BESTSELLER",
      title: "Optimum Nutrition <span>Beta-Alanine Powder</span>",
      benefits: ["1.6g Pure Beta-Alanine per serving", "Enhanced muscular endurance", "Supports intense training sessions"],
      cta: "View on Amazon",
      disclaimer: "Trusted quality from ON",
      img: "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/61qPoiNSkHL._AC_SL1500_-removebg-preview.png",
      url: "https://amzn.to/4jERa8t"
    },
    benefits: {
      title: "Meta-Analysis of Athletic Benefits",
      intro: "Beta-alanine effectiveness has been validated by over 100 clinical studies, with maximal ergogenic effect for high-intensity exercise.",
      b1: { title: "Lactate Threshold", desc: "Delays H+ ion accumulation, allowing for high-intensity maintenance 15-20% longer." },
      b2: { title: "Anaerobic Power", desc: "Significant power output improvement during repeated sprints or heavy sets." },
      b3: { title: "Recovery", desc: "Accelerates intracellular pH restoration between explosive efforts." },
      b4: { title: "Work Volume", desc: "Increased total weight lifted per session (+12% average)." }
    },
    ad2: {
      badge: "PREMIUM CHOICE",
      title: "NOW Sports <span>Beta-Alanine 750mg</span>",
      benefits: ["High-potency veggie capsules", "Supports muscular endurance", "Informed-Sport certified"],
      cta: "Buy Now on Amazon",
      disclaimer: "Purity and potency guaranteed",
      img: "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/61k6PUxzP3L._AC_SL1500_-removebg-preview.png",
      url: "https://amzn.to/4pBY3sx"
    },
    dosage: {
      title: "Dosage Protocols",
      intro: "Strategy relies on cumulative dose rather than a single acute intake.",
      d1: { title: "Intensive Charge", value: "6.4 g/day", desc: "Rapid loading phase (4-6 weeks)" },
      d3: { title: "Maintenance", value: "1.2 - 2.0 g/day", desc: "After saturation (Long-term usage)" },
      timingTitle: "Timing & Optimization",
      t1: { icon: "⚡", label: "Pre-workout", text: "Provides psychological boost effect via paresthesia." },
      t2: { icon: "🍽️", label: "With Meals", text: "Insulin facilitates beta-alanine transport into the muscle." },
      t3: { icon: "💊", label: "Fractionating", text: "ESSENTIAL: Divide into 1.6g doses every 3h to limit tingling." },
      tip: "Tip: Ingest with 30-50g of carbs to maximize uptake."
    },
    combos: {
      title: "Ergogenic Synergies",
      c1: { badge: "Power", title: "Creatine Monohydrate", desc: "Double buffering effect: creatine for ATP, beta-alanine for pH balance." },
      c2: { badge: "Focus", title: "Anhydrous Caffeine", desc: "Improves tolerance to discomfort during high-intensity sessions." },
      c3: { badge: "Balance", title: "L-Taurine", desc: "Prevents transporter depletion during long-term supplementation." },
      c4: { badge: "Alkalinity", title: "Sodium Bicarbonate", desc: "Buffers blood while carnosine buffers muscle tissue." }
    },
    faq: {
      title: "FAQ & Beta-Alanine SEO Guide",
      items: [
        { q: "Why does my skin tingle?", a: "This is paresthesia, a harmless reaction of nerve endings. It usually subsides within 60 minutes. It's not an allergy." },
        { q: "Does it help with fat loss?", a: "Indirectly, yes. By allowing higher intensity and volume, it increases calorie burn during workouts." },
        { q: "Can I stack Creatine with Beta-Alanine?", a: "Definitely. It's the 'Gold Standard' stack. Creatine for ATP energy, Beta-alanine for pH management." },
        { q: "Is it safe for kidneys?", a: "No clinical studies in healthy individuals show kidney or liver toxicity. It is highly safe." },
        { q: "How long to see results?", a: "Full muscle saturation takes 4-6 weeks. It's a cumulative effect, not immediate." }
      ]
    },
    ad3: {
      badge: "BEST VALUE",
      title: "Nutricost <span>Beta-Alanine (300g)</span>",
      benefits: ["Unflavored pure powder", "Non-GMO and Gluten-free", "Tested by independent labs"],
      cta: "See Amazon Price",
      disclaimer: "Maximum servings for minimum price",
      img: "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/61RlTcn6OWL._AC_SL1500_-removebg-preview.png",
      url: "https://amzn.to/3NeuOP0"
    },
    comparison: {
      title: "2026 Solution Comparison",
      subtitle: "Find the ideal format for your muscle performance",
      headers: ["Format", "Target", "Purity", "Paresthesia", "Amazon"],
      products: [
        { name: "Pure Powder", target: "Value & Purity", purity: "100%", sideEffects: "High", price: "Discover" },
        { name: "Performance Blend", target: "Strength & Pump", purity: "Complex", sideEffects: "Medium", price: "Discover" },
        { name: "SR Capsules", target: "Zero Discomfort", purity: "95%+", sideEffects: "None", price: "Discover" }
      ]
    },
    footer: {
      readingTime: "15 minutes",
      updated: "March 2026",
      disclaimer: "MEDICAL DISCLAIMER: The information here is not a prescription. Consult a healthcare professional before starting any supplementation."
    },
    research: {
      title: "Clinical Study Index",
      intro: "Major references that established the foundations of modern supplementation.",
      items: [
        { title: "Influence of carnosine on exercise", source: "Harris et al., Amino Acids", link: "#" },
        { title: "Beta-alanine and muscle endurance", source: "Hill et al., Amino Acids", link: "#" },
        { title: "Meta-analysis: Anaerobic threshold", source: "Saunders et al., BJSM", link: "#" }
      ]
    }
  },
  ES: {
    badge: "Referencia Científica 2026",
    title: "Beta-Alanina",
    subtitle: "Bioquímica de la Carnosina y Ergogenia Muscular",
    intro: "La beta-alanina es el único beta-aminoácido presente de forma natural en el cuerpo humano. A diferencia de la alfa-alanina, su posición estructural impide que se incorpore a las proteínas, sirviendo exclusivamente como el precursor limitante para la síntesis de carnosina.",
    stat1: { num: "179 mg/kg", label: "Dosis de carga acumulada" },
    stat2: { num: "+80%", label: "Aumento carnosina muscular" },
    stat3: { num: "4.2 min", label: "Ganancia de tiempo al esfuerzo" },
    toc: {
      title: "Resumen Experto",
      items: {
        definition: "Estructura y Síntesis",
        benefits: "Análisis de Rendimiento",
        mechanism: "Fisiología del Amortiguamiento",
        dosage: "Protocolos Clínicos",
        safety: "Toxicología y Parestesia",
        combos: "Sinergies Ergogénicas",
        comparison: "Guía comparativa de productos"
      }
    },
    definition: {
      title: "Estructura Molecular y Rol Biológico",
      p1: "La Beta-Alanina es un aminoácido no proteinogénico. Su síntesis endógena se realiza principalmente en el hígado. En el músculo, entra a través de los transportadores TauT, donde se une a la histidina mediante la carnosina sintetasa.",
      p2: "Niveles altos de carnosina se correlacionam con el rendimiento en deportes explosivos. La suplementación permite saturar las fibras de Tipo II (rápidas), que tienen la mayor capacidad de almacenamiento.",
      compoundsTitle: "Propiedades Bioquímicas",
      c1: { title: "Quelante Metálico", desc: "La carnosina se une a metales pesados y protege contra el estrés oxidativo." },
      c2: { title: "Anti-Glicación", desc: "Previene la formación de productos de glicación avanzada (AGEs)." },
      c3: { title: "Sensibilidad al Calcio", desc: "Aumenta la sensibilidad de las miofibrillas al calcio para una contracción más fuerte." }
    },
    fiberSection: {
      title: "Enfoque: Fibras de Tipo II",
      desc: "La carnosina se concentra selectivamente en las fibras de contracción rápida. Estas fibras generan la mayor cantidad de lactato durante el esfuerzo máximo."
    },
    taurineSection: {
      title: "Interacción con la Taurina",
      desc: "La Beta-Alanina y la Taurina comparten el mismo transportador (TauT). En dosis crónicas muy altas, puede ocurrir competencia."
    },
    vegeSection: {
      title: "Indispensable para Vegetarianos",
      desc: "La carnosina se encuentra exclusivamente en tejidos animales. Los vegetarianos tienen niveles de carnosina muscular un 50% más bajos de media."
    },
    ad1: {
      badge: "PUREZA MÁXIMA",
      title: "Beta-Alanina <span>Micronizada Pura</span>",
      benefits: ["Cero aditivos, 100% pura", "Absorción rápida", "Formato ahorro 500g"],
      cta: "Descubrir Polvo",
      disclaimer: "Grado Farmacéutico certificado",
      img: "https://images.unsplash.com/photo-1593073196024-500b407e3727?w=400&q=80",
      url: "#"
    },
    benefits: {
      title: "Meta-Análisis de Beneficios Atléticos",
      intro: "La eficacia de la beta-alanina ha sido validada por más de 100 estudios clínicos.",
      b1: { title: "Umbral de Lactato", desc: "Retrasa la acumulación de iones H+, permitiendo mantener la intensidad un 15-20% más de tiempo." },
      b2: { title: "Potencia Anaeróbica", desc: "Mejora significativa de la potencia media en sprints repetidos." },
      b3: { title: "Recuperación", desc: "Acelera la restauración del pH intracellulare entre esfuerzos explosivos." },
      b4: { title: "Volumen de Trabajo", desc: "Aumento de la carga total levantada por sesión (+12% de media)." }
    },
    ad2: {
      badge: "BOOSTER INTENSO",
      title: "Pre-Workout <span>Elite Carno-Max</span>",
      benefits: ["Sinergia Citrulina + Creatina", "Cafeína de liberación lenta", "Enfoque mental láser"],
      cta: "Optimizar mi Sesión",
      disclaimer: "Fórmula utilizada por Pro-Atletas",
      img: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=400&q=80",
      url: "#"
    },
    dosage: {
      title: "Protocolos de Dosificación",
      intro: "La estrategia se basa en la dosis acumulada más que en una toma única.",
      d1: { title: "Carga Intensiva", value: "6.4 g/día", desc: "Fase de carga rápida (4-6 semanas)" },
      d3: { title: "Mantenimiento", value: "1.2 - 2.0 g/día", desc: "Tras la saturación (Uso a largo plazo)" },
      timingTitle: "Timing y Optimización",
      t1: { icon: "⚡", label: "Pre-workout", text: "Efecto psicológico inmediato vía parestesia." },
      t2: { icon: "🍽️", label: "Con Comidas", text: "La insulina facilita el transporte de beta-alanina al músculo." },
      t3: { icon: "💊", label: "Fraccionamiento", text: "ESENCIAL: Dividir en dosis de 1.6g cada 3h para limitar picores." },
      tip: "Truco: Ingerir con 30-50g de carbohidratos para maximizar absorción."
    },
    combos: {
      title: "Sinergies Ergogénicas",
      c1: { badge: "Potencia", title: "Creatina Monohydrate", desc: "Efecto doble tampón: creatina para ATP, beta-alanina para pH." },
      c2: { badge: "Foco", title: "Cafeína Anhidra", desc: "Mejora la tolerancia a la incomodidad durante el ejercicio intenso." },
      c3: { badge: "Equilibrio", title: "L-Taurine", desc: "Evita el agotamiento de transportadores en uso crónico." },
      c4: { badge: "Alcalinidad", title: "Bicarbonato de Sodio", desc: "Amortigua la sangre mientras la carnosina amortigua el músculo." }
    },
    faq: {
      title: "FAQ & Guía SEO Beta-Alanina",
      items: [
        { q: "¿Por qué me pica la piel?", a: "Es parestesia, una reacción inofensiva de los nervios. Desaparece en 60 minutos." },
        { q: "¿Ayuda a perder grasa?", a: "Indirectamente. Al entrenar más duro por más tiempo, quemas más calorías por sesión." },
        { q: "¿Puedo mezclar Creatina y Beta-Alanina?", a: "Sí, es el stack 'Gold Standard'. Creatina para energía ATP y Beta-alanina para el pH." },
        { q: "¿Es malo para los riñones?", a: "No hay evidencia de toxicidad renal en personas sanas. Es un suplemento muy seguro." },
        { q: "¿Cuándo veré resultados?", a: "La saturación completa tarda 4-6 semanas. Es un efecto acumulativo." }
      ]
    },
    ad3: {
      badge: "CONFORT TOTAL",
      title: "Beta-Alanina <span>SR (Sustained Release)</span>",
      benefits: ["Cero picores (parestesia)", "Liberación durante 8 horas", "Ideal para estómagos sensibles"],
      cta: "Probar Liberación Prolongada",
      disclaimer: "Tecnología Patentada sin efectos secundarios",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
      url: "#"
    },
    comparison: {
      title: "Comparativa Soluciones 2026",
      subtitle: "Encuentra el formato ideal para tu rendimiento muscular",
      headers: ["Format", "Objetivo", "Pureza", "Parestesia", "Amazon"],
      products: [
        { name: "Polvo Puro", target: "Ahorro y Pureza", purity: "100%", sideEffects: "Alto", price: "Descubrir" },
        { name: "Mezcla Rendimiento", target: "Fuerza y Bombeo", purity: "Complejo", sideEffects: "Medio", price: "Descubrir" },
        { name: "Cápsulas SR", target: "Cero Incomodidad", purity: "95%+", sideEffects: "Nulo", price: "Descubrir" }
      ]
    },
    footer: {
      readingTime: "15 minutes",
      updated: "Marzo 2026",
      disclaimer: "AVISO MÉDICO: La información aquí presentada no constituye una prescripción. Consulte con un médico antes de cualquier suplementación."
    },
    research: {
      title: "Índice de Estudios Clínicos",
      intro: "Referencias principales que establecieron las bases de la suplementación moderna.",
      items: [
        { title: "Influencia de la carnosina", source: "Harris et al., Amino Acids", link: "#" },
        { title: "Beta-alanina e resistencia", source: "Hill et al., Amino Acids", link: "#" },
        { title: "Meta-análisis", source: "Saunders et al., BJSM", link: "#" }
      ]
    }
  },
  IT: {
    badge: "Riferimento Scientifico 2026",
    title: "Beta-Alanina",
    subtitle: "Biochimica della Carnosina ed Ergogenia Muscolare",
    intro: "La beta-alanina è l'unico beta-amminoacido naturale nel corpo umano. Serve esclusivamente come precursore limitante per la sintesi della carnosina, il più potente tampone intracellulare nei nostri muscoli.",
    stat1: { num: "179 mg/kg", label: "Dose di carico cumulativa" },
    stat2: { num: "+80%", label: "Aumento carnosina muscolare" },
    stat3: { num: "4.2 min", label: "Guadagno tempo allo sforzo" },
    toc: {
      title: "Sommario Esperto",
      items: {
        definition: "Struttura e Sintesi",
        benefits: "Analisi Performance",
        mechanism: "Fisiologia del Tampone",
        dosage: "Protocolli Clinici",
        safety: "Tossicologia e Parestesia",
        combos: "Sinergie Ergogeniche",
        comparison: "Guia comparativa prodotti"
      }
    },
    definition: {
      title: "Struttura Molecolare e Ruolo Biologico",
      p1: "La Beta-Alanina è un amminoacido non proteinogenico. La sintesi avviene nel fegato. Nel muscolo, entra tramite i trasportatori TauT, dove viene legata all'istidina dalla carnosina sintetase.",
      p2: "Elevati livelli di carnosina sono correlati alle prestazioni esplosive. La supplementazione satura le fibre di Tipo II (veloci), che hanno la maggiore capacità di stoccaggio.",
      compoundsTitle: "Propriedades Biochimiche",
      c1: { title: "Chelante Metallico", desc: "La carnosina lega i metalli pesanti e protegge dallo stress ossidativo." },
      c2: { title: "Anti-Glicazione", desc: "Previene la formazione di prodotti di glicazione avanzata (AGEs)." },
      c3: { title: "Sensibilità al Calcio", desc: "Aumenta la sensibilità delle miofibrille al calcio per una contrazione più forte." }
    },
    fiberSection: {
      title: "Focus: Fibre di Tipo II",
      desc: "La carnosina si concentra selettivamente nelle fibre a contrazione rapida. Queste fibre generano la maggior parte del lattato durante lo sforzo massimo."
    },
    taurineSection: {
      title: "Interazione with the Taurina",
      desc: "Beta-Alanina e Taurina condividono lo stesso trasportatore (TauT). In dosi croniche elevate, può verificarsi competizione."
    },
    vegeSection: {
      title: "Indispensabile per Vegetariani",
      desc: "La carnosina si trova solo nei tessuti animali. I vegetariani hanno livelli di carnosina muscolare inferiori del 50% mediamente."
    },
    ad1: {
      badge: "MASSIMA PUREZZA",
      title: "Beta-Alanina <span>Micronizzata Pura</span>",
      benefits: ["Zero additivi, 100% pura", "Assorbimento rapido", "Formato risparmio 500g"],
      cta: "Scopri la Polvere",
      disclaimer: "Grado Farmaceutico certificato",
      img: "https://images.unsplash.com/photo-1593073196024-500b407e3727?w=400&q=80",
      url: "#"
    },
    benefits: {
      title: "Meta-Analisi dei Benefici Atletici",
      intro: "L'efficacia della beta-alanina è stata validata da oltre 100 studi clinici.",
      b1: { title: "Soglia del Lattato", desc: "Ritarda l'accumulo di ioni H+, mantenendo l'intensità elevata il 15-20% più a lungo." },
      b2: { title: "Potenza Anaerobica", desc: "Miglioramento significativo della potenza media in sprint ripetuti." },
      b3: { title: "Recupero", desc: "Accelera il ripristino del pH intracellulare tra sforzi esplosivi." },
      b4: { title: "Volume de Lavoro", desc: "Aumento del carico totale sollevato per sessione (+12% in media)." }
    },
    ad2: {
      badge: "BOOSTER INTENSO",
      title: "Pre-Workout <span>Elite Carno-Max</span>",
      benefits: ["Sinergia Citrullina + Creatina", "Caffeina a rilascio lento", "Focus mentale laser"],
      cta: "Ottimizzare la Sessione",
      disclaimer: "Formula utilizzata da Pro-Atleti",
      img: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=400&q=80",
      url: "#"
    },
    dosage: {
      title: "Protocolli di Dosaggio",
      intro: "La strategy si basa sulla dose cumulata più che sulla presa singola.",
      d1: { title: "Carico Intensivo", value: "6.4 g/giorno", desc: "Fase di carico rapida (4-6 settimane)" },
      d3: { title: "Mantenimento", value: "1.2 - 2.0 g/giorno", desc: "Dopo la saturazione (Uso a lungo termine)" },
      timingTitle: "Timing e Ottimizzazione",
      t1: { icon: "⚡", label: "Pre-workout", text: "Effetto boost psicologico immediato tramite parestesia." },
      t2: { icon: "🍽️", label: "Ai Pasti", text: "L'insulina facilita il trasporto di beta-alanina nel muscolo." },
      t3: { icon: "💊", label: "Frazionamento", text: "ESSENZIALE: Dividere in dosi da 1.6g ogni 3h per limitare i formicolii." },
      tip: "Trucco: Assumere con 30-50g de carboidrati per massimizzare l'assorbimento."
    },
    combos: {
      title: "Sinergie Ergogeniche",
      c1: { badge: "Potenza", title: "Creatina Monoidrato", desc: "Effetto doppio tampone: creatina per ATP, beta-alanina per pH." },
      c2: { badge: "Focus", title: "Caffeina Anidra", desc: "Migliora la tolleranza al fastidio durante lo sforzo intenso." },
      c3: { badge: "Equilibrio", title: "L-Taurine", desc: "Evita l'esaurimento dei trasportatori TauT nell'uso cronico." },
      c4: { badge: "Alcalinità", title: "Bicarbonato di Sodio", desc: "Tampona il sangue mentre la carnosina tampona il muscolo." }
    },
    faq: {
      title: "FAQ & Guia SEO Beta-Alanina",
      items: [
        { q: "Perché sento formicolio?", a: "È la parestesia, una reazione innocua dei nervi. Scompare in circa un'ora." },
        { q: "Aiuta a perdere grasso?", a: "Indirettamente sì. Consentendo sessioni più intense, bruci più calorie." },
        { q: "Posso mixare Creatina e Beta-Alanina?", a: "Certamente. È lo stack 'Gold Standard' per forza e resistenza." },
        { q: "È dannosa per i reni?", a: "Nessuno studio ha mostrato tossicità in soggetti sani. È molto sicura." },
        { q: "Quando vedrò i risultati?", a: "La saturazione richiede 4-6 settimane. L'effetto è cumulativo." }
      ]
    },
    ad3: {
      badge: "COMFORT TOTALE",
      title: "Beta-Alanina <span>SR (Sustained Release)</span>",
      benefits: ["Zero formicolii (parestesia)", "Rilascio per 8 ore", "Ideale per stomaci sensibili"],
      cta: "Provare Rilascio Prolungato",
      disclaimer: "Tecnologia Brevettata senza effetti collaterali",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
      url: "#"
    },
    comparison: {
      title: "Confronto Soluzioni 2026",
      subtitle: "Trova il formato ideale per le tue prestazioni muscolari",
      headers: ["Format", "Obiettivo", "Purezza", "Parestesia", "Amazon"],
      products: [
        { name: "Polvere Pura", target: "Risparmio e Purezza", purity: "100%", sideEffects: "Alto", price: "Scopri" },
        { name: "Performance Blend", target: "Força e Pump", purity: "Complesso", sideEffects: "Medio", price: "Scopri" },
        { name: "Capsule SR", target: "Zero Disagio", purity: "95%+", sideEffects: "Nullo", price: "Scopri" }
      ]
    },
    footer: {
      readingTime: "15 minuti",
      updated: "Marzo 2026",
      disclaimer: "AVVISO MÉDICO: Le informazioni non costituiscono prescrizione. Consultare un medico prima di qualsiasi supplementazione."
    },
    research: {
      title: "Indice degli Studi Clinici",
      intro: "Riferimenti principali che hanno stabilito le basi della moderna integrazione.",
      items: [
        { title: "Influenza della carnosine", source: "Harris et al., Amino Acids", link: "#" },
        { title: "Beta-alanina e resistenza", source: "Hill et al., Amino Acids", link: "#" },
        { title: "Meta-analisi", source: "Saunders et al., BJSM", link: "#" }
      ]
    }
  },
  PT: {
    badge: "Referência Científica 2026",
    title: "Beta-Alanina",
    subtitle: "Bioquímica da Carnosina e Ergogenia Muscular",
    intro: "A beta-alanina é o único beta-aminoácido natural no corpo humano. Serve exclusivamente como o precursor limitante para a síntese de carnosina, o tampão intracelular mais potente nos nossos músculos.",
    stat1: { num: "179 mg/kg", label: "Dose de carga cumulativa" },
    stat2: { num: "+80%", label: "Aumento carnosina muscular" },
    stat3: { num: "4.2 min", label: "Ganho de tempo ao esforço" },
    toc: {
      title: "Resumo Especialista",
      items: {
        definition: "Estrutura e Síntese",
        benefits: "Análise de Performance",
        mechanism: "Fisiologia do Tampão",
        dosage: "Protocolos Clínicos",
        safety: "Toxicologia e Parestesia",
        combos: "Sinergies Ergogénicas",
        comparison: "Guia comparativo de produtos"
      }
    },
    definition: {
      title: "Estrutura Molecular e Papel Biológico",
      p1: "A Beta-Alanina é um aminoácido não-proteinogénico. A síntese ocorre no fígado. No músculo, entra através dos transportadores TauT, onde é ligada à histidina pela carnosina sintetase.",
      p2: "Níveis elevados de carnosina correlacionam-se com a performance explosiva. A suplementação permite saturar as fibras de Tipo II (rápidas), que têm a maior capacidade de armazenamento.",
      compoundsTitle: "Propriedades Bioquímicas",
      c1: { title: "Quelante Metálico", desc: "A carnosina liga metais pesados e protege contra o stress oxidativo." },
      c2: { title: "Anti-Glicação", desc: "Previne a formação de produtos de glicação avanzada (AGEs)." },
      c3: { title: "Sensibilidade ao Cálcio", desc: "Aumenta la sensibilidade das miofibrilhas ao cálcio para contrações mais fortes." }
    },
    fiberSection: {
      title: "Foco: Fibras de Tipo II",
      desc: "A carnosina concentra-se seletivamente nas fibras de contração rápida. Estas fibras geram a maior parte do lactato durante o esforço máximo."
    },
    taurineSection: {
      title: "Interação com a Taurina",
      desc: "Beta-Alanina e Taurina partilham o mesmo transportador (TauT). Em doses crónicas elevadas, pode ocorrer competição."
    },
    vegeSection: {
      title: "Indispensável para Vegetarianos",
      desc: "A carnosina encontra-se exclusivamente em tecidos animais. Os vegetarianos têm níveis de carnosina muscular 50% mais baixos em média."
    },
    ad1: {
      badge: "PUREZA MÁXIMA",
      title: "Beta-Alanina <span>Micronizada Pura</span>",
      benefits: ["Zero additivos, 100% pura", "Absorção rápida", "Formato poupança 500g"],
      cta: "Descobrir em Pó",
      disclaimer: "Grau Farmacêutico certificado",
      img: "https://images.unsplash.com/photo-1593073196024-500b407e3727?w=400&q=80",
      url: "#"
    },
    benefits: {
      title: "Meta-Análise de Benefícios Atléticos",
      intro: "A eficácia da beta-alanina foi validada por mais de 100 estudios clínicos.",
      b1: { title: "Limiar de Lactato", desc: "Atrasa a acumulação de iões H+, permitindo manter a intensidade 15-20% mais tempo." },
      b2: { title: "Potência Anaeróbia", desc: "Melhoria significativa da potência média em sprints repetidos." },
      b3: { title: "Recuperação", desc: "Acelera o restauro do pH intracelular entre esforços explosivos." },
      b4: { title: "Volume de Trabalho", desc: "Aumento da carga total levantada por sessão (+12% de média)." }
    },
    ad2: {
      badge: "BOOSTER INTENSO",
      title: "Pre-Workout <span>Elite Carno-Max</span>",
      benefits: ["Sinergia Citrulina + Creatina", "Cafeína de libertação lenta", "Foco mental laser"],
      cta: "Otimizar a Minha Sessão",
      disclaimer: "Fórmula utilizada por Pro-Atletas",
      img: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=400&q=80",
      url: "#"
    },
    dosage: {
      title: "Protocolos de Dosagem",
      intro: "A estratégia baseia-se na dose acumulada em vez de uma toma única.",
      d1: { title: "Carga Intensiva", value: "6.4 g/dia", desc: "Fase de carga rápida (4-6 semanas)" },
      d3: { title: "Manutenção", value: "1.2 - 2.0 g/dia", desc: "Após a saturação (Uso a largo prazo)" },
      timingTitle: "Timing e Otimização",
      t1: { icon: "⚡", label: "Pré-treino", text: "Efeito boost psicológico immediato via parestesia." },
      t2: { icon: "🍽️", label: "Com Refeição", text: "A insulina facilita o transporte de beta-alanina para o muscle." },
      t3: { icon: "💊", label: "Fracionamento", text: "ESSENCIAL: Dividir em doses de 1.6g a cada 3h para limitar formigueiros." },
      tip: "Truque: Ingerir com 30-50g de hidratos para maximizar absorção."
    },
    combos: {
      title: "Sinergies Ergogénicas",
      c1: { badge: "Potência", title: "Creatina Monoidratada", desc: "Duplo efeito tampão: creatina para ATP, beta-alanina para o pH." },
      c2: { badge: "Foco", title: "Cafeína Anidra", desc: "Melhora a tolerância ao desconforto durante o treino intenso." },
      c3: { badge: "Equilibrio", title: "L-Taurine", desc: "Evita o esgotamento dos transportadores TauT em uso prolongado." },
      c4: { badge: "Alcalinidade", title: "Bicarbonato de Sódio", desc: "Amortece o sangue enquanto a carnosina amortece o músculo." }
    },
    faq: {
      title: "FAQ & Guia SEO Beta-Alanina",
      items: [
        { q: "Por que sinto formigueiros?", a: "É a parestesia, uma reação inofensiva dos nervos. Desaparece em 60 minutos." },
        { q: "Ajuda a perder gordura?", a: "Indiretamente. Ao treinar mais duro, aumenta a queima calórica por sessão." },
        { q: "Posso misturar Creatina e Beta-Alanina?", a: "Sim, é o stack 'Gold Standard'. Creatina para energia e Beta-alanina para o pH." },
        { q: "É perigoso para los rins?", a: "Nenhum estudo mostrou toxicidade em pessoas saudáveis. É altamente seguro." },
        { q: "Quanto tempo para resultados?", a: "A saturação completa leva 4-6 semanas. O efeito é cumulativo." }
      ]
    },
    ad3: {
      badge: "CONFORTO TOTALE",
      title: "Beta-Alanina <span>SR (Sustained Release)</span>",
      benefits: ["Sem formigueiros (parestesia)", "Libertação durante 8 horas", "Ideal para estómagos sensíveis"],
      cta: "Testar Libertação Prolongada",
      disclaimer: "Tecnologia Patenteada sem efeitos secundários",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
      url: "#"
    },
    comparison: {
      title: "Comparativo Soluções 2026",
      subtitle: "Encontre o formato ideal para a sua performance muscular",
      headers: ["Format", "Objetivo", "Pureza", "Parestesia", "Amazon"],
      products: [
        { name: "Pó Puro", target: "Poupança e Pureza", purity: "100%", sideEffects: "Alto", price: "Descobrir" },
        { name: "Performance Blend", target: "Força e Pump", purity: "Complex", sideEffects: "Médio", price: "Descobrir" },
        { name: "Cápsulas SR", target: "Zero Desconforto", purity: "95%+", sideEffects: "Nulo", price: "Descobrir" }
      ]
    },
    footer: {
      readingTime: "15 minutes",
      updated: "Março 2026",
      disclaimer: "AVISO MÉDICO: As informations não constituem prescrizione. Consultar um médico antes de qualquer suplementação."
    },
    research: {
      title: "Índice de Estudos Clínicos",
      intro: "Principais referências que estabeleceram as bases da suplementação moderna.",
      items: [
        { title: "Influência da carnosine", source: "Harris et al., Amino Acids", link: "#" },
        { title: "Beta-alanine e resistência", source: "Hill et al., Amino Acids", link: "#" },
        { title: "Meta-análise", source: "Saunders et al., BJSM", link: "#" }
      ]
    }
  },
  DE: {
    badge: "Wissenschaftliche Referenz 2026",
    title: "Beta-Alanin",
    subtitle: "Biochemie von Carnosin und muskuläre Ergogenik",
    intro: "Beta-Alanin ist die einzige natürlich vorkommende Beta-Aminosäure im menschlichen Körper. Im Gegensatz zu Alpha-Alanin verhindert seine Struktur den Einbau in Proteine. Es dient ausschließlich als geschwindigkeitsbestimmender Vorläufer für die Carnosinsynthese, dem stärksten intrazellulären Puffer in unseren Muskeln.",
    stat1: { num: "179 mg/kg", label: "Kumulative Ladedosis" },
    stat2: { num: "+80%", label: "Anstieg des Muskel-Carnosins" },
    stat3: { num: "4.2 min", label: "Gewinn bis zur Erschöpfung" },
    toc: {
      title: "Experten-Zusammenfassung",
      items: {
        definition: "Struktur & Synthese",
        benefits: "Leistungsanalyse",
        mechanism: "Puffer-Physiologie",
        dosage: "Klinische Protokolle",
        safety: "Toxikologie & Parästhesie",
        combos: "Ergogene Synergien",
        comparison: "Produktvergleich"
      }
    },
    definition: {
      title: "Molekulare Struktur & Biologische Rolle",
      p1: "Beta-Alanin ist eine nicht-proteinogene Aminosäure. Die endogene Synthese findet in der Leber statt. Im Muskel gelangt sie über TauT-Transporter ins Gewebe, wo sie durch Carnosin-Synthetase an Histidin gebunden wird. Da Histidin reichlich vorhanden ist, ist die Verfügbarkeit von Beta-Alanin der kritische limitierende Faktor.",
      p2: "Hohe Carnosinspiegel korrelieren mit der Leistung in explosiven Sportarten. Eine Supplementierung ermöglicht die Sättigung von Typ-II-Fasern (schnell zuckend), die die höchste Speicherkapazität haben, aber auch die meisten H+-Ionen produzieren.",
      compoundsTitle: "Biochemische Eigenschaften",
      c1: { title: "Metall-Chelator", desc: "Carnosin bindet Schwermetalle und schützt vor oxidativem Stress der Membranen." },
      c2: { title: "Anti-Glykation", desc: "Verhindert die Bildung von Advanced Glycation End-products (AGEs)." },
      c3: { title: "Kalzium-Sensitivität", desc: "Erhöht die Empfindlichkeit der Myofibrillen gegenüber Kalzium für stärkere Kontraktionen." }
    },
    fiberSection: {
      title: "Fokus: Typ-II-Fasern",
      desc: "Carnosin konzentriert sich selektiv in schnell zuckenden Fasern. Diese Fasern erzeugen bei maximaler Anstrengung das meiste Laktat. Durch Erhöhung der Speicher verlängern Sie die Dauer Ihrer Explosivkraft."
    },
    taurineSection: {
      title: "Taurin-Interaktion",
      desc: "Beta-Alanin und Taurin nutzen denselben Transporter (TauT). Bei chronisch hohen Dosen tritt ein Wettbewerb auf. Bei einer Anwendung über 12 Wochen empfehlen wir eine kombinierte Einnahme, um einen Taurinmangel zu vermeiden."
    },
    vegeSection: {
      title: "Essentiell für Vegetarier",
      desc: "Carnosin kommt ausschließlich in tierischem Gewebe vor. Vegetarier und Veganer haben im Durchschnitt 50% niedrigere Muskel-Carnosinspiegel. Hier ist die Supplementierung eine Gesundheitsstrategie ebenso wie Leistungssteigerung."
    },
    ad1: {
      badge: "AMAZON BESTSELLER",
      title: "Optimum Nutrition <span>Beta-Alanin Pulver</span>",
      benefits: ["1.6g Reines Beta-Alanin pro Portion", "Verbesserte Muskelausdauer", "Unterstützt intensives Training"],
      cta: "Auf Amazon ansehen",
      disclaimer: "Bewährte Qualität von ON",
      img: "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/61qPoiNSkHL._AC_SL1500_-removebg-preview.png",
      url: "https://amzn.to/4jERa8t"
    },
    benefits: {
      title: "Meta-Analyse sportlicher Vorteile",
      intro: "Die Wirksamkeit von Beta-Alanin wurde durch über 100 klinische Studien bestätigt, mit maximalem ergogenem Effekt bei hochintensivem Training.",
      b1: { title: "Laktatschwelle", desc: "Verzögert die H+-Ionen-Akkumulation, was eine 15-20% längere Aufrechterhaltung hoher Intensität ermöglicht." },
      b2: { title: "Anaerobe Kraft", desc: "Signifikante Verbesserung der durchschnittlichen Kraftleistung bei wiederholten Sprints." },
      b3: { title: "Erholung", desc: "Beschleunigt die Wiederherstellung des intrazellulären pH-Werts zwischen explosiven Belastungen." },
      b4: { title: "Arbeitsvolumen", desc: "Erhöhtes Gesamtgewicht pro Trainingseinheit (+12% im Durchschnitt)." }
    },
    ad2: {
      badge: "PREMIUM WAHL",
      title: "NOW Sports <span>Beta-Alanin 750mg</span>",
      benefits: ["Hochdosierte Veggie-Kapseln", "Unterstützt die Ausdauer", "Informed-Sport zertifiziert"],
      cta: "Jetzt bei Amazon kaufen",
      disclaimer: "Reinheit und Potenz garantiert",
      img: "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/61k6PUxzP3L._AC_SL1500_-removebg-preview.png",
      url: "https://amzn.to/4pBY3sx"
    },
    dosage: {
      title: "Dosierungsprotokolle",
      intro: "Die Strategie basiert auf der kumulativen Dosis statt auf einer einmaligen Einnahme.",
      d1: { title: "Intensiv-Phase", value: "6.4 g/Tag", desc: "Schnelle Ladephase (4-6 Wochen)" },
      d3: { title: "Erhaltung", value: "1.2 - 2.0 g/Tag", desc: "Nach der Sättigung (Langzeitanwendung)" },
      timingTitle: "Timing & Optimierung",
      t1: { icon: "⚡", label: "Pre-Workout", text: "Bietet psychologischen Boost durch Parästhesie (Kribbeln)." },
      t2: { icon: "🍽️", label: "Zu Mahlzeiten", text: "Insulin erleichtert den Beta-Alanin-Transport in den Muskel." },
      t3: { icon: "💊", label: "Splittung", text: "ESSENTIELL: In 1.6g Dosen alle 3h aufteilen, um Kribbeln zu minimieren." },
      tip: "Tipp: Mit 30-50g Kohlenhydraten einnehmen, um die Aufnahme zu maximieren."
    },
    combos: {
      title: "Ergogene Synergien",
      c1: { badge: "Kraft", title: "Kreatin-Monohydrat", desc: "Doppelter Puffereffekt: Kreatin für ATP, Beta-Alanin für den pH-Wert." },
      c2: { badge: "Fokus", title: "Wasserfreies Koffein", desc: "Verbessert die Toleranz gegenüber Belastungsschmerz bei hoher Intensität." },
      c3: { badge: "Balance", title: "L-Taurin", desc: "Verhindert die Erschöpfung der Transporter bei langfristiger Einnahme." },
      c4: { badge: "Alkalität", title: "Natriumbicarbonat", desc: "Puffert das Blut, während Carnosin das Muskelgewebe puffert." }
    },
    faq: {
      title: "FAQ & Beta-Alanin Guide",
      items: [
        { q: "Warum kribbelt meine Haut?", a: "Das ist Parästhesie, eine harmlose Reaktion der Nervenenden. Sie lässt meist nach 60 Minuten nach." },
        { q: "Hilft es beim Fettabbau?", a: "Indirekt ja. Durch höheres Volumen und Intensität verbrennen Sie mehr Kalorien pro Training." },
        { q: "Kann ich Kreatin und Beta-Alanin mischen?", a: "Absolut. Es ist der 'Gold Standard' Stack. Kreatin für ATP, Beta-Alanin für das pH-Management." },
        { q: "Ist es sicher für die Nieren?", a: "Keine Studien zeigen Toxizität bei gesunden Menschen. Es gilt als sehr sicher." },
        { q: "Wann sehe ich Ergebnisse?", a: "Die volle Muskelsättigung dauert 4-6 Wochen. Es ist ein kumulativer Effekt." }
      ]
    },
    ad3: {
      badge: "BESTES ANGEBOT",
      title: "Nutricost <span>Beta-Alanin (300g)</span>",
      benefits: ["Geschmacksneutrales Reinpulver", "Gentechnikfrei und glutenfrei", "Laborgeprüfte Qualität"],
      cta: "Preis bei Amazon sehen",
      disclaimer: "Maximale Portionen zum minimalen Preis",
      img: "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/61RlTcn6OWL._AC_SL1500_-removebg-preview.png",
      url: "https://amzn.to/3NeuOP0"
    },
    comparison: {
      title: "Vergleich der Lösungen 2026",
      subtitle: "Finden Sie das ideale Format für Ihre Muskelleistung",
      headers: ["Format", "Ziel", "Reinheit", "Kribbeln", "Amazon"],
      products: [
        { name: "Reines Pulver", target: "Preis & Reinheit", purity: "100%", sideEffects: "Hoch", price: "Entdecken" },
        { name: "Performance Blend", target: "Kraft & Pump", purity: "Komplex", sideEffects: "Mittel", price: "Entdecken" },
        { name: "SR Kapseln", target: "Null Kribbeln", purity: "95%+", sideEffects: "Keine", price: "Entdecken" }
      ]
    },
    footer: {
      readingTime: "15 Minuten",
      updated: "März 2026",
      disclaimer: "MEDIZINISCHER HINWEIS: Die hier präsentierten Informationen sind kein Ersatz für ärztlichen Rat. Konsultieren Sie einen Arzt vor der Einnahme."
    },
    research: {
      title: "Index klinischer Studien",
      intro: "Wichtige Referenzen, die das Fundament der modernen Supplementierung bilden.",
      items: [
        { title: "Influence of carnosine on exercise", source: "Harris et al., Amino Acids", link: "#" },
        { title: "Beta-alanine and muscle endurance", source: "Hill et al., Amino Acids", link: "#" },
        { title: "Meta-analysis: Anaerobic threshold", source: "Saunders et al., BJSM", link: "#" }
      ]
    }
  }
};
