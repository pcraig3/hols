module.exports = {
  pages: {
    about: {
      title: 'À propos',
      documentTitle: 'À propos — Canada Holidays',
      metaDescription:
        'Consultez mes sources, utilisez l’API ou contactez-moi pour en savoir plus.',
      intro:
        'Le travail, ça poche, je sais. Mais en attendant l’avenir sans travail que nous méritons tous, on peut au moins se réjouir du prochain jour férié : <a href="{{homeUrl}}">{{holidayName}}</a>.',
      calendarTitle: '« Je veux ajouter les jours fériés à mon calendrier »',
      calendar:
        'Mais oui ! <a href="{{calendarUrl}}" title="vous pouvez ajouter les jours fériés du Canada pour l’année {{year}} à votre calendrier">C’est possible</a> !',
      feedbackTitle: '« [Quelque chose] ne va pas »',
      feedback:
        'Laissez-moi un message sur <a href="{{feedbackUrl}}">la page de commentaires</a> et je ferai de mon mieux.',
      groundhogTitle: '« Et le jour de la marmotte ?? »',
      groundhog:
        'Le <a href="{{groundhogUrl}}" target="_blank" rel="noopener noreferrer">jour de la marmotte</a> est sans doute la fête la plus amusante, mais ce n’est <strong>pas</strong> un jour férié au Canada ni aux États-Unis.',
      meTitle: 'Moi',
      me: 'Bonjour, je m’appelle <a class="pcraig3" href="{{authorUrl}}" title="Paul Craig" target="_blank" rel="noopener">Paul</a> et, pour une raison que j’ignore, je paie pour ce site. <a href="{{githubUrl}}" target="_blank" rel="noopener">Le code est sur GitHub</a> si vous voulez « emprunter » un peu de ma propriété intellectuelle.',
      links: {
        groundhog: 'https://groundhog-day.com',
        author: 'https://pcraig.ca',
        github: 'https://github.com/pcraig3/hols',
      },
    },
    addHolidays: {
      title: 'Ajouter les jours fériés canadiens à votre calendrier',
      documentTitle: 'Ajouter les jours fériés canadiens à votre calendrier — Canada Holidays',
      metaDescription:
        'Abonnez-vous à un calendrier des jours fériés canadiens ou téléchargez-les pour les importer dans Outlook, iCal ou Google Agenda. Choisissez tous les jours fériés ou ceux de votre région.',
      intro: 'Il existe deux façons d’ajouter les jours fériés à votre calendrier :',
      remoteOption: 'Ajouter l’URL d’un calendrier distant qui se met automatiquement à jour.',
      downloadOption:
        'Télécharger les jours fériés et les importer dans votre application de calendrier préférée.',
      streamTitle: 'S’abonner aux jours fériés canadiens',
      remoteTitle: 'Importer les jours fériés à l’aide d’une URL de calendrier',
      remoteDescription:
        'Si vous utilisez Outlook, iCal ou Google Agenda, vous pouvez importer les jours fériés directement à partir d’une URL. Les jours fériés de {{year}} et {{nextYear}} seront ajoutés immédiatement. Ceux de {{followingYear}} seront ajoutés automatiquement vers la fin de {{year}}.',
      regionalCodeHelp:
        'Pour obtenir uniquement les jours fériés de votre région, remplacez <code>[regionID]</code> dans l’URL par <a href="{{codesUrl}}" target="_blank" rel="noopener">le code à deux lettres de votre province ou territoire</a> (p. ex. « AB » ou « ON »).',
      downloadTitle: 'Télécharger les jours fériés',
      downloadHelp:
        'Si vous ne savez pas comment les importer après le téléchargement, <a href="#import-holidays" aria-label="{{importAriaLabel}}">un petit mode d’emploi vous attend plus bas</a>.',
      importAriaLabel:
        'Lien vers les instructions pour importer les jours fériés dans votre calendrier',
      allTitle: 'Télécharger tous les jours fériés légaux du Canada',
      allHeading:
        'Télécharger tous les jours fériés <span class="visuallyHidden">légaux</span> du Canada',
      allDescription: 'Pour les collectionneurs de jours fériés canadiens.',
      getAll: 'Tous les jours fériés',
      federalTitle: 'Télécharger les jours fériés sous réglementation fédérale',
      federalRow: 'Jours fériés fédéraux',
      federalHeading:
        'Télécharger les jours fériés <span class="visuallyHidden">légaux</span> sous réglementation fédérale',
      federalDescription:
        'Pour les pilotes de ligne, les passionnés de politiques fédérales, etc. <a href="{{federalUrl}}">Découvrez si les jours fériés fédéraux s’appliquent à vous</a>.',
      getFederal: 'Jours fériés fédéraux',
      regionalTitle: 'Jours fériés par région',
      regionalHeading:
        'Télécharger les jours fériés <span class="visuallyHidden">légaux</span> par région',
      regionalDescription: 'Pour les gens ordinaires ou les indépendantistes.',
      getRegional: 'Jours fériés ({{id}})',
      importHeading:
        'Importer les jours fériés <span class="visuallyHidden">légaux</span> dans votre calendrier',
      importDescription:
        'Téléchargez les jours fériés canadiens, puis importez-les dans Outlook, iCal ou Google Agenda.',
      importEasy: 'Ajouter des jours fériés à votre calendrier, c’est facile.',
      importStep1:
        'Cliquez sur un bouton de cette page pour télécharger un fichier <code>.ics</code> contenant les jours fériés de {{year}} et {{nextYear}}',
      importStep2:
        'Double-cliquez sur le fichier (ou faites-le glisser dans votre application de calendrier)',
      importStep3: 'Confirmez l’importation',
      importStep4: 'Terminé ! <span role="img" aria-label="Cow-boy heureux">🤠</span>',
      backToTop: 'Retour en haut',
      links: {
        regionalCodes:
          'https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/remplir-feuillets-sommaires/feuillets-sommaires-financiers/declaration-revenus-placements-t5/codes-provinces-territoires.html',
      },
    },
    api: {
      title: 'API de Canada Holidays',
      documentTitle: 'API de Canada Holidays — Canada Holidays',
      metaDescription:
        'Une API JSON gratuite sur les jours fériés au Canada. Consultez tous les jours fériés ou filtrez-les par région.',
      intro:
        'L’<a href="{{apiUrl}}" target="_blank" rel="noopener">API de Canada Holidays</a> répertorie les jours fériés des 13 provinces et territoires du Canada, y compris les jours fériés fédéraux.',
      featuresTitle: 'Fonctionnalités',
      allHolidays: 'Obtenir tous les jours fériés avec leurs régions',
      allRegions: 'Obtenir toutes les régions avec leurs jours fériés',
      federalHolidays: 'Obtenir les jours fériés fédéraux',
      nationalHolidays: 'Obtenir les jours fériés nationaux',
      nextHoliday: 'Obtenir le prochain jour férié de chaque région',
      years:
        'Obtenir les jours fériés des années passées et futures : <code>{{firstYear}}</code>, ⋯, <code>{{currentYear}}</code>, ⋯, <code>{{lastYear}}</code>.',
      extraFeaturesTitle: 'Et en plus (!!!), plein d’autres trucs gratuits',
      free: 'C’est gratuit (<span aria-hidden="true">✨</span>)',
      support:
        '<a href="{{supportUrl}}" target="_blank" rel="noopener">Un canal d’assistance dédié</a>',
      bilingual: 'Le site et l’API sont tous deux bilingues (français et anglais)',
      standards:
        'Alignée, plus ou moins, sur les <a href="{{standardsUrl}}" target="_blank" rel="noopener">normes du gouvernement du Canada sur les API</a> (<span aria-hidden="true">🤙</span>)',
      openSource:
        '<a href="{{githubUrl}}" target="_blank" rel="noopener">Code source ouvert</a>, ce qui est chouette si vous êtes un peu geek',
      openApi:
        '<a href="{{specUrl}}" target="_blank" rel="noopener">Une spécification OpenAPI</a>, ce qui est <em>encore plus chouette</em> pour les geeks <em>encore plus passionnés</em>',
      missionCritical:
        'N’hésitez surtout pas à l’utiliser pour votre système critique à plusieurs milliards de dollars.',
      documentationTitle: 'Documentation',
      documentation:
        'Vous trouverez une spécification OpenAPI dans le fichier <a href="{{specUrl}}" target="_blank" rel="noopener"><code>Canada-Holidays-API.v1.yaml</code></a>, ainsi qu’une page <a href="{{swaggerUrl}}" target="_blank" rel="noopener">SwaggerHub</a> où vous pouvez tester les points de terminaison.',
      githubOverview:
        'Il y a aussi un <a href="{{overviewUrl}}" title="Documentation de l’API" target="_blank" rel="noopener">aperçu général sur GitHub (en anglais)</a>, si vous êtes du genre à ne lire que le premier et le dernier chapitre.',
      citationsTitle: 'Sources',
      citations:
        'J’ai rassemblé des liens vers <a href="{{sourcesUrl}}">toutes les sources</a> utilisées pour chaque région du Canada. Les données renvoyées par l’API devraient donc être exactes.',
      mistakes:
        'Des erreres peuvent quand même se glisser — <a href="{{feedbackUrl}}">faites-moi signe</a> si vous en trouvez.',
      backToTop: 'Retour en haut',
      links: {
        support: 'https://twitter.com/pcraig3',
        standards:
          'https://www.canada.ca/fr/gouvernement/systeme/gouvernement-numerique/innovations-gouvernementales-numeriques/normes-gouvernement-canada-api.html',
        github: 'https://github.com/pcraig3/hols',
        spec: 'https://github.com/pcraig3/hols/blob/main/reference/Canada-Holidays-API.v1.yaml',
        swagger: 'https://app.swaggerhub.com/apis/pcraig3/canada-holidays/',
        overview: 'https://github.com/pcraig3/hols/blob/main/API.md',
      },
    },
    error: {
      backHome: 'Prochain jour férié au Canada',
      documentTitle: 'Erreur : {{status}} — Canada Holidays',
      invalidYear:
        'Erreur : Aucun jour férié pour l’année « {{year}} ». Années acceptées : [{{years}}].',
      invalidProvince:
        'Erreur : Aucune province ni aucun territoire avec le code « {{provinceId}} ». Codes acceptés : [{{provinceIds}}].',
      notFound: 'Oups ! Cette page n’existe pas. Et si vous retourniez à l’accueil ? 👇',
      notFoundMeta: 'Oups ! Cette page n’existe pas.',
    },
    federallyRegulated: {
      title: 'Les jours fériés fédéraux s’appliquent-ils à moi ?',
      documentTitle: 'Les jours fériés fédéraux s’appliquent-ils à moi ? — Canada Holidays',
      metaDescription:
        'Découvrez si vous avez droit aux jours fériés fédéraux ou provinciaux au Canada.',
      intro:
        'Probablement pas, mais cela dépend de votre emploi. La plupart des personnes qui travaillent au Canada ont congé les jours fériés provinciaux, et non fédéraux.',
      provincesLink:
        '<a href="{{provincesUrl}}">Choisissez votre province ou territoire</a> pour connaître votre prochain jour férié',
      federalLink: 'Consultez les <a href="{{federalUrl}}">prochains jours fériés fédéraux</a>',
      regulatedTitle: 'Qui relève de la réglementation fédérale ?',
      regulatedIntro:
        'Tous les emplois au Canada relèvent soit <strong>d’un gouvernement provincial</strong>, soit <strong>du gouvernement fédéral</strong>. Si vous travaillez dans un secteur sous réglementation fédérale, les règles fédérales sur les jours fériés s’appliquent à vous plutôt que les règles provinciales.',
      regulatedExamples:
        'Environ 6 % des employés au Canada travaillent dans des secteurs sous réglementation fédérale. En voici quelques exemples :',
      banks: 'les banques',
      airlines: 'les compagnies aériennes',
      postOffices: 'les services postaux',
      civilService: 'la fonction publique fédérale',
      fullList:
        'Vous pouvez consulter <a href="{{industriesUrl}}" title="Liste des entreprises et secteurs sous réglementation fédérale" target="_blank" rel="noopener">la liste complète</a> du gouvernement du Canada.',
      differenceTitle: 'Quelle est la différence ?',
      differenceIntro:
        'Parfois, les jours fériés provinciaux et fédéraux coïncident, comme Noël et le jour de l’An, mais pas toujours.',
      remembranceIntro:
        'Par exemple, l’Ontario ne reconnaît pas le jour du Souvenir comme jour férié, ce qui signifie que :',
      remembranceExample:
        'le 11 novembre, les bureaux de poste sont fermés, mais les écoles sont ouvertes',
      familyIntro:
        'En revanche, l’Ontario observe le jour de la Famille, contrairement au gouvernement fédéral. Cela signifie que :',
      familyExample:
        'le troisième lundi de février, les écoles sont fermées, mais les bureaux de poste sont ouverts',
      howTitle: 'Comment savoir quels jours fériés s’appliquent à moi ?',
      howIntro:
        'Vous avez probablement congé les jours fériés provinciaux. En cas de doute, demandez à un collègue ou consultez <a href="{{industriesUrl}}" target="_blank" rel="noopener">la liste des secteurs sous réglementation fédérale</a>.',
      backToTop: 'Retour en haut',
      links: {
        industries:
          'https://www.canada.ca/fr/services/emplois/milieu-travail/milieux-reglementation-federale.html',
      },
    },
    feedback: {
      title: 'Commentaires',
      documentTitle: 'Commentaires — Canada Holidays',
      metaDescription:
        'Signlez une erreur, faites-moi un compliment ou envoyez-moi simplement un message.',
      intro:
        'Si vous remarquez des informations erronées ou une mise en page bizarre, faites-moi signe. Vous aiderez plein de monde, tellement mon <abbr title="Optimisation pour les moteurs de recherche">SEO</abbr> est incroyablement bon.',
      support:
        'D’un autre côté, si vous <span role="img" aria-label="aimez">❤️</span> mon site et souhaitez me soutenir sur Patreon, on peut aussi s’arranger.',
      emailPrompt: 'Envoyez-moi un courriel, svp',
    },
    optionalHolidays: {
      title: 'Jours fériés facultatifs au Canada',
      documentTitle: 'Jours fériés facultatifs au Canada — Canada Holidays',
      metaDescription:
        'Les jours fériés facultatifs sont couramment observés, mais ne sont pas obligatoires. Découvrez ceux qui peuvent s’appliquer à votre milieu de travail.',
      whatAreTitle: 'Que sont les jours fériés facultatifs ?',
      whatAreIntro:
        'Les jours fériés facultatifs sont souvent observés, mais ne sont pas imposés par la loi. Les entreprises peuvent <em>choisir</em> de les observer, sans y être obligées.',
      normalWorkday:
        'Si votre lieu de travail n’observe pas un jour férié facultatif, celui-ci est traité comme une journée de travail ordinaire.',
      civicExample:
        'Le <strong>congé civique</strong> du mois d’août n’est <em>pas</em> un jour férié prévu par la loi en Ontario, mais de nombreuses entreprises accordent tout de même un congé à leur personnel.',
      boxingExample:
        'Le <strong>lendemain de Noël</strong> <em>est</em> un jour férié en Ontario et pour les employés sous réglementation fédérale. Dans toutes les autres provinces du Canada, il s’agit d’un jour férié facultatif.',
      backTo: 'Retour aux jours fériés :',
      alberta: 'Jours fériés en Alberta',
      britishColumbia: 'Jours fériés en Colombie-Britannique',
      manitoba: 'Jours fériés au Manitoba',
      newBrunswick: 'Jours fériés au Nouveau-Brunswick',
      newfoundland: 'Jours fériés à Terre-Neuve',
      nunavut: 'Jours fériés au Nunavut',
      ontario: 'Jours fériés en Ontario',
      quebec: 'Jours fériés au Québec',
      differenceTitle: 'Quelle est la différence entre les jours fériés légaux et facultatifs ?',
      statutoryIntro:
        'Les jours fériés légaux sont établis par la loi, et les employés ont des droits particuliers en matière de rémunération et de congés. Lors d’un jour férié légal, vous pourriez avoir droit à :',
      paidDayOff: 'une journée de congé payée ;',
      extraPay: 'une rémunération supplémentaire pour avoir travaillé ce jour-là ; ou',
      substituteDayOff: 'une journée de congé payée à une autre date, en remplacement.',
      optionalRules:
        'Les employeurs <em>peuvent</em> aussi observer des jours fériés facultatifs, mais cela varie selon le cas. Sur le plan juridique, ils ne sont pas tenus de les observer. Pour la plupart des employés, ce sont des journées de travail ordinaires.',
      whyTitle: 'Pourquoi les employeurs observent-ils des jours fériés facultatifs ?',
      whyIntro:
        'Les employeurs peuvent observer des jours fériés facultatifs pour diverses raisons :',
      collectiveAgreement:
        'Si vous êtes syndiqué, votre convention collective peut prévoir des jours fériés facultatifs qui ne sont pas établis par la loi provinciale',
      businessClosure:
        'Certaines entreprises ferment les jours où les écoles et les bureaux de poste sont fermés',
      tradition:
        'Certaines entreprises observent traditionnellement un jour férié facultatif, et c’est maintenant devenu une attente',
      closing:
        'Les jours fériés facultatifs ne sont pas automatiquement garantis par la loi, mais ils peuvent s’appliquer à votre milieu de travail. Vérifiez toujours auprès de votre employeur si vous y avez droit.',
      backToTop: 'Retour en haut',
    },
    province: {
      tableTitle: 'Jours fériés en {{year}} — {{provinceName}}',
      tableTitleFederal: 'Jours fériés fédéraux en {{year}} — {{provinceName}}',
      tableHeading: 'Jours fériés en {{year}} — {{provinceName}}',
      tableHeadingFederal: 'Jours fériés fédéraux en {{year}} — {{provinceName}}',
      nationalHoliday: 'Jour férié national',
      federalHoliday: 'Jour férié fédéral',
      federalHolidaysTitle: 'Jours fériés fédéraux',
      provinceHolidaysTitle: 'Jours fériés — {{provinceName}}',
      optionalHoliday: 'Jour férié facultatif',
      optional: 'Facultatif',
      source: 'Source',
      allSources: 'Toutes les sources',
      backToTop: 'Retour en haut',
    },
    provinces: {
      title: 'Toutes les régions du Canada',
      documentTitle: 'Toutes les régions du Canada — Canada Holidays',
      metaDescription: 'Prochains jours fériés dans toutes les régions du Canada.',
      allHolidays: 'Tous les jours fériés au Canada',
      federalHolidays: 'Jours fériés fédéraux',
      federalDescription:
        'Le gouvernement fédéral et les <a href="{{industriesUrl}}" target="_blank" rel="noopener">secteurs sous réglementation fédérale</a> observent les jours fériés fédéraux plutôt que les jours fériés provinciaux.',
      federalMore: 'Découvrez si les jours fériés fédéraux s’appliquent à vous',
      links: {
        industries:
          'https://www.canada.ca/fr/services/emplois/milieu-travail/milieux-reglementation-federale.html',
      },
    },
    sources: {
      title: 'Toutes les sources',
      documentTitle: 'Toutes les sources — Canada Holidays',
      metaDescription:
        'Sources regroupées sur les jours fériés au Canada. Les jours fériés varient selon la région et le secteur d’activité. Retrouvez ici toutes les sources au même endroit.',
      intro:
        'Les jours fériés au Canada varient selon la région et le secteur d’activité. Voici donc les sources dans des formats relativement faciles à consulter.',
      formatsAside:
        '(Je propose aussi des <a href="{{legislationAnchorUrl}}">formats moins conviviaux</a> pour les spécialistes des jours fériés.)',
      federalTitle: 'Secteurs sous réglementation fédérale',
      federalHolidays: 'Jours fériés fédéraux',
      federalDescription: '10 jours fériés par an, plus les vendredis après-midi.',
      provincesTitle: 'Provinces et territoires',
      provincesDescription: 'Fabriqué au Canada, assemblé à la main à Ottawa.',
      legislationTitle: 'Lois sur les jours fériés',
      legislationLinkTitle: 'Sources (y compris les lois) sur GitHub',
      legislationBody:
        'Si vous aimez le droit, j’ai rassemblé des <a href="{{legislationUrl}}" title="{{legislationLinkTitle}}" target="_blank" rel="noopener" data-event="true" data-action="all-sources-link" data-label="all-sources-link-canada">liens vers les lois pertinentes pour chaque région</a>. Servez-vous sans gêne !',
      backToTop: 'Retour en haut',
      links: {
        legislation: 'https://github.com/pcraig3/hols#citations',
      },
    },
  },
  routes: {
    ui: {
      canada: {
        documentTitle: 'Jours fériés au Canada en {{year}}',
        metaCurrent:
          'Le prochain jour férié au Canada est {{holidayName}}, le {{date}}. Consultez les {{count}} jours fériés au Canada en {{year}}.',
        metaYear: 'Consultez les {{count}} jours fériés au Canada en {{year}}.',
        region: 'Canada',
      },
      province: {
        documentTitle:
          'Jours fériés en {{year}} — {{provinceName}} ({{provinceCode}}) — Canada Holidays',
        metaCurrent:
          'Prochain jour férié — {{provinceName}} : {{holidayName}}, le {{date}}. Consultez les {{count}} jours fériés en {{year}} — {{provinceName}}.',
        metaYear: 'Consultez les {{count}} jours fériés en {{year}} — {{provinceName}}.',
      },
      federal: {
        documentTitle: 'Jours fériés fédéraux au Canada en {{year}}',
        metaCurrent:
          'Le prochain jour férié fédéral au Canada est {{holidayName}}, le {{date}}. Consultez les {{count}} jours fériés fédéraux au Canada en {{year}}.',
        metaYear: 'Consultez les {{count}} jours fériés fédéraux au Canada en {{year}}.',
        region: 'Fédéral',
      },
    },
  },
  components: {
    adBanner: {
      label: 'Publicité',
      placeholder: 'Emplacement publicitaire',
    },
    calButton: {
      addToCalendar: 'Ajouter à votre calendrier',
    },
    nav: {
      allRegions: 'Régions',
      about: 'À propos',
      api: 'API',
      feedback: 'Commentaires',
      menu: 'Menu',
    },
    nextHoliday: {
      canada: 'Le prochain jour férié au Canada est',
      federal: 'Le prochain jour férié fédéral au Canada est',
      province: 'Prochain jour férié — {{regionLabel}}',
      observed: 'Observé :',
      on: ', le',
    },
    nextHolidayBox: {
      federalWho: 'Découvrez à qui s’appliquent les jours fériés fédéraux',
    },
    nextYearLink: {
      province: 'Jours fériés en {{year}} — {{provinceName}}',
      federal: 'Jours fériés fédéraux en {{year}}',
    },
    observedDateKey: {
      observed: 'Observé :',
      boxingDay: 'Comme Noël est observé le lundi, {{holidayName}} est reporté au mardi suivant.',
      afterNewYears:
        'Comme le jour de l’An est observé le lundi, {{holidayName}} est reporté au mardi suivant.',
      closestMonday: '{{holidayName}} est observé le lundi le plus près du {{date}}.',
      weekend:
        'Lorsque {{holidayName}} tombe une fin de semaine, ce jour férié est observé le lundi suivant.',
    },
    observingProvinces: {
      nationalHoliday: 'Jour férié national',
      observedInOne: 'Observé dans la région suivante :',
      observedInMany: 'Observé dans les régions suivantes :',
      observedFederally: 'Observé dans',
      federalIndustries: 'les secteurs sous réglementation fédérale',
      listMiddleSeparator: ', ',
      listTwoSeparator: ' et ',
      listLastSeparator: ' et ',
      andFederalOne: ', ainsi que dans',
      andFederalMany: ', ainsi que dans',
    },
    provincePicker: {
      viewByRegion: 'Afficher par région',
      see: 'Voir',
      nationwide: 'Canada',
      federal: 'Fédéral',
      viewByYear: 'Afficher par année',
      holidaysFor: 'jours fériés en',
      submit: 'Afficher',
      regions: {
        AB: 'Alberta',
        BC: 'Colombie-Britannique',
        MB: 'Manitoba',
        NB: 'Nouveau-Brunswick',
        NL: 'Terre-Neuve-et-Labrador',
        NS: 'Nouvelle-Écosse',
        NT: 'Territoires du Nord-Ouest',
        NU: 'Nunavut',
        ON: 'Ontario',
        PE: 'Île-du-Prince-Édouard',
        QC: 'Québec',
        SK: 'Saskatchewan',
        YT: 'Yukon',
      },
    },
    provinceTitle: {
      title: 'Jours fériés en {{year}}',
      federalTitle: 'Jours fériés fédéraux en {{year}}',
    },
    skipLink: {
      main: 'Aller au contenu principal',
    },
  },
  dates: {
    relative: {
      today: 'C’est aujourd’hui !',
      tomorrow: 'C’est demain !',
      future: 'C’est dans {{distance}}',
    },
  },
  ics: {
    federal: 'Fédéral',
    federalIndustries: 'les secteurs sous réglementation fédérale',
    nationalHoliday: 'Jour férié national',
    notNationalHoliday:
      'Ce jour férié n’est pas national; il pourrait ne pas être observé dans votre région',
    observedInOne: 'Observé dans la région suivante : {{regions}}.',
    observedInMany: 'Observé dans les régions suivantes : {{regions}}.',
    observedFederally: 'Observé dans les secteurs sous réglementation fédérale.',
    observedInOneAndFederal:
      'Observé dans la région suivante : {{regions}}, ainsi que dans les secteurs sous réglementation fédérale.',
    observedInRegionsAndFederal:
      'Observé dans les régions suivantes : {{regions}}, ainsi que dans les secteurs sous réglementation fédérale.',
    observedOn: 'Observé le {{date}}.',
    and: 'et',
  },
  utils: {
    richSnippets: {
      canada: 'Prochain jour férié au Canada',
      federal: 'Prochain jour férié fédéral au Canada',
      province: 'Prochain jour férié : {{region}}',
    },
  },
}
