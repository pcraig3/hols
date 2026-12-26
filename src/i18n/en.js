module.exports = {
  pages: {
    about: {
      title: 'About',
      documentTitle: 'About — Canada Holidays',
      metaDescription: 'Check my sources, use the API, get in touch, etc.',
      intro:
        'Work sucks, I know. But until we get the post-work future we all deserve, <a href="{{homeUrl}}">{{holidayName}}</a> is what we have to look forward to.',
      calendarTitle: '“I want to add holidays to my calendar”',
      calendar:
        'Heck yes you do! And <a href="{{calendarUrl}}" title="you can add Canada’s {{year}} holidays to your calendar">you can</a>!',
      feedbackTitle: '“[Something] is wrong”',
      feedback: 'Leave me some <a href="{{feedbackUrl}}">/feedback</a> and I’ll do my best.',
      groundhogTitle: '“What about Groundhog Day??”',
      groundhog:
        '<a href="{{groundhogUrl}}" target="_blank" rel="noopener noreferrer">Groundhog Day</a> is arguably the most fun holiday but (regrettably) it is <strong>not</strong> a stat holiday in Canada or the USA.',
      meTitle: 'Me',
      me: 'Hello, my name is <a class="pcraig3" href="{{authorUrl}}" title="Paul Craig" target="_blank" rel="noopener">Paul</a> and I am paying for this site for some reason. <a href="{{githubUrl}}" target="_blank" rel="noopener">Code is on GitHub</a> if you want to ‘borrow’ any of my intellectual property.',
      links: {
        groundhog: 'https://groundhog-day.com',
        author: 'https://pcraig.ca',
        github: 'https://github.com/pcraig3/hols',
      },
    },
    addHolidays: {
      title: 'Add Canadian holidays to your calendar',
      documentTitle: 'Add Canadian holidays to your calendar — Canada Holidays',
      metaDescription:
        'Stream or download Canadian holidays and import them to your Outlook, iCal, or Google Calendar. Add all Canadian statutory holidays or just for your region.',
      intro: 'There are 2 ways to add holidays to your calendar:',
      remoteOption: 'Adding a “remote calendar” URL that will keep itself updated.',
      downloadOption:
        'Downloading the holidays locally and importing them into your preferred calendar program.',
      streamTitle: 'Stream Canadian statutory holidays',
      remoteTitle: 'Import holidays with “remote calendar” URL',
      remoteDescription:
        'If you use Outlook, iCal, or Google Calendar, you can import holidays directly from a URL. Holidays for {{year}}—{{nextYear}} will be added immediately. Holidays for {{followingYear}} will be added automatically toward the end of {{year}}.',
      regionalCodeHelp:
        'If you only want holidays for your region, replace <code>[regionID]</code> in the URL with <a href="{{codesUrl}}" target="_blank" rel="noopener">your two-character regional code</a> (e.g., “AB” or “ON”).',
      downloadTitle: 'Download holidays',
      downloadHelp:
        'If you’re not sure how to import them after downloading, <a href="#import-holidays" aria-label="{{importAriaLabel}}">there’s a little "how-to" further down</a>.',
      importAriaLabel: 'On-page link: import statutory holidays into your calendar',
      allTitle: 'Download all Canadian statutory holidays',
      allHeading: 'Download all Canadian <span class="visuallyHidden">statutory</span> holidays',
      allDescription: 'For the Canadian completist.',
      getAll: 'Get all holidays',
      federalTitle: 'Download federally-regulated statutory holidays',
      federalRow: 'Federal holidays',
      federalHeading:
        'Download federally-regulated <span class="visuallyHidden">statutory</span> holidays',
      federalDescription:
        'For airline pilots, federal policy wonks, etc. <a href="{{federalUrl}}">Find out if federal holidays apply to you</a>.',
      getFederal: 'Get federal holidays',
      regionalTitle: 'Regional holidays',
      regionalHeading: 'Download regional <span class="visuallyHidden">statutory</span> holidays',
      regionalDescription: 'For regular folks or secessionists.',
      getRegional: 'Get {{id}} holidays',
      importHeading:
        'Import <span class="visuallyHidden">statutory</span> holidays into your calendar',
      importDescription:
        'Download Canadian holidays and then import them to your Outlook, iCal, or Google Calendar.',
      importEasy: 'Adding holidays to your calendar is easy.',
      importStep1:
        'Clicking a button on this page will download an <code>.ics</code> file with all holidays in {{year}} and {{nextYear}}',
      importStep2: 'Double-click the file (or drag it into your preferred calendar)',
      importStep3: 'Confirm you want to import ’em',
      importStep4: 'Done! <span role="img" aria-label="Happy cowboy">🤠</span>',
      backToTop: 'Back to top',
      links: {
        regionalCodes:
          'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/financial-slips-summaries/return-investment-income-t5/provincial-territorial-codes.html',
      },
    },
    api: {
      title: 'Canada Holidays API',
      documentTitle: 'Canada Holidays API — Canada Holidays',
      metaDescription:
        'A free JSON API for Canada’s statutory holidays. Return all holidays or filter by a specific region.',
      intro:
        'The <a href="{{apiUrl}}" target="_blank" rel="noopener">Canada Holidays API</a> lists public holidays for all 13 provinces and territories in Canada, including federal holidays.',
      featuresTitle: 'Features',
      allHolidays: 'Get all holidays with associated regions',
      allRegions: 'Get all regions with associated holidays',
      federalHolidays: 'Get federal holidays',
      nationalHolidays: 'Get national holidays',
      nextHoliday: 'Get upcoming (“next”) holiday for each region',
      years:
        'Get holidays for past/future years: <code>{{firstYear}}</code>, ⋯, <code>{{currentYear}}</code>, ⋯, <code>{{lastYear}}</code>.',
      extraFeaturesTitle: 'Plus(!!!) check out all the goodies you get for free',
      free: 'It’s free (<span aria-hidden="true">✨</span>)',
      support:
        '<a href="{{supportUrl}}" target="_blank" rel="noopener">Dedicated support channel</a>',
      bilingual: 'The site and the API are both bilingual (English and French)',
      standards:
        'Basically compliant with <a href="{{standardsUrl}}" target="_blank" rel="noopener">Government of Canada Standards on APIs</a> (<span aria-hidden="true">🤙</span>)',
      openSource:
        '<a href="{{githubUrl}}" target="_blank" rel="noopener">Open source</a> which is cool if you’re a nerd',
      openApi:
        '<a href="{{specUrl}}" target="_blank" rel="noopener">Documented with an OpenAPI spec</a> which is <em>even cooler</em> for <em>even nerdier</em> nerds',
      missionCritical: 'Definitely use it for your billions of dollars mission-critical system.',
      documentationTitle: 'Documentation',
      documentation:
        'There’s an OpenAPI spec at <a href="{{specUrl}}" target="_blank" rel="noopener"><code>Canada-Holidays-API.v1.yaml</code></a> and a <a href="{{swaggerUrl}}" target="_blank" rel="noopener">SwaggerHub</a> page where you can test the endpoints.',
      githubOverview:
        'There’s also a <a href="{{overviewUrl}}" title="API documentation" target="_blank" rel="noopener">basic overview on GitHub</a> if you’re a “read-the-first-and-last-chapter” kind of person.',
      citationsTitle: 'Citations',
      citations:
        'I’ve collected references to <a href="{{sourcesUrl}}">all the sources</a> I’m using for each region in Canada, so data returned from the API should all be accurate.',
      mistakes:
        'Mistaeks do happen, however — <a href="{{feedbackUrl}}">lemme know</a> if you spot any.',
      backToTop: 'Back to top',
      links: {
        support: 'https://twitter.com/pcraig3',
        standards:
          'https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/government-canada-standards-apis.html',
        github: 'https://github.com/pcraig3/hols',
        spec: 'https://github.com/pcraig3/hols/blob/main/reference/Canada-Holidays-API.v1.yaml',
        swagger: 'https://app.swaggerhub.com/apis/pcraig3/canada-holidays/',
        overview: 'https://github.com/pcraig3/hols/blob/main/API.md',
      },
    },
    error: {
      backHome: 'Canada’s next public holiday',
      documentTitle: 'Error: {{status}} — Canada Holidays',
      invalidYear: 'Error: No holidays for the year “{{year}}”. Accepted years are: [{{years}}].',
      invalidProvince:
        'Error: No province with id “{{provinceId}}”. Accepted province IDs are: [{{provinceIds}}].',
      notFound: 'Oopsie daisy. Maybe head back to the home page? 👇',
      notFoundMeta: 'Oopsie daisy',
    },
    federallyRegulated: {
      title: 'Do federal holidays apply to me?',
      documentTitle: 'Do federal holidays apply to me? — Canada Holidays',
      metaDescription: 'How to tell if you get federal holidays or provincial holidays in Canada.',
      intro:
        'Probably not, but it depends on your job. Most Canadian workers get provincial holidays off, not federal ones.',
      provincesLink:
        '<a href="{{provincesUrl}}">Pick your province or territory</a> to see your next holiday',
      federalLink: 'See <a href="{{federalUrl}}">upcoming federal holidays</a>',
      regulatedTitle: 'Who’s federally regulated?',
      regulatedIntro:
        'All jobs in Canada are regulated by <strong>a provincial government</strong> or <strong>the federal government</strong>. If you work in a federally regulated industry, federal holiday rules apply to you instead of provincial holidays.',
      regulatedExamples:
        'Approximately 6% of Canadian employees work in federally regulated industries. Some examples are:',
      banks: 'banks',
      airlines: 'airlines',
      postOffices: 'post offices',
      civilService: 'the federal civil service',
      fullList:
        'You can check with the Government of Canada for <a href="{{industriesUrl}}" title="the list of Federally Regulated Businesses and Industries" target="_blank" rel="noopener">the full list</a>.',
      differenceTitle: 'What’s the difference?',
      differenceIntro:
        'Sometimes, provincial holidays are the same as federal holidays — like Christmas, or New Year’s — but not always.',
      remembranceIntro:
        'For example, the province of Ontario doesn’t observe Remembrance Day, which means',
      remembranceExample: 'on November 11, post offices are closed but schools are open',
      familyIntro:
        'However, Ontario observes Family Day but the federal government doesn’t. So that means',
      familyExample:
        'on the third Monday in February, schools are closed but post offices will be open',
      howTitle: 'How can I tell which holidays apply to me?',
      howIntro:
        'Most likely you get provincial holidays, but if you’re not sure, you can ask someone you work with or check out <a href="{{industriesUrl}}" target="_blank" rel="noopener">the list of federally regulated industries</a>.',
      backToTop: 'Back to top',
      links: {
        industries:
          'https://www.canada.ca/en/services/jobs/workplace/federally-regulated-industries.html',
      },
    },
    feedback: {
      title: 'Feedback',
      documentTitle: 'Feedback — Canada Holidays',
      metaDescription: 'Reprt a problem, tell me I’m cool, or let’s just chat even.',
      intro:
        'If you notice any wrong info or weird layouts, please get in touch. You’ll be helping lots of people out b/c of how crazy good my <abbr title="Search Engine Optimization">SEO</abbr> is.',
      support:
        'On the other hand, if you <span role="img" aria-label="heart">❤️</span> my site and want to support me on Patreon, we can figure that out as well.',
      emailPrompt: 'Email me pls',
    },
    optionalHolidays: {
      title: 'Optional holidays in Canada',
      documentTitle: 'Optional holidays in Canada — Canada Holidays',
      metaDescription:
        'Optional holidays are commonly observed but not legally mandated. Your workplace may observe optional holidays.',
      whatAreTitle: 'What are optional holidays?',
      whatAreIntro:
        'Optional holidays are commonly observed but not legally mandated. Businesses may <em>choose</em> to opt-in to optional holidays but they don’t have to.',
      normalWorkday:
        'If your workplace doesn’t observe an optional holiday, it is treated just like any other work day.',
      civicExample:
        'The August <strong>Civic Holiday</strong> is <em>not</em> a statutory holiday in Ontario, but many businesses still give their employees the day off.',
      boxingExample:
        '<strong>Boxing Day</strong> <em>is</em> a statutory holiday in Ontario, and for federally regulated employees. For all other provinces in Canada, Boxing Day is an optional holiday.',
      backTo: 'Back to:',
      alberta: 'Alberta holidays',
      britishColumbia: 'British Columbia holidays',
      manitoba: 'Manitoba holidays',
      newBrunswick: 'New Brunswick holidays',
      newfoundland: 'Newfoundland holidays',
      nunavut: 'Nunavut holidays',
      ontario: 'Ontario holidays',
      quebec: 'Quebec holidays',
      differenceTitle: 'How are statutory holidays different from optional holidays?',
      statutoryIntro:
        'Statutory holidays are established by law, and employees have specific rights to holiday pay and time off. On a stat holiday, you might get:',
      paidDayOff: 'a paid day off;',
      extraPay: 'extra pay for working on the holiday; or',
      substituteDayOff: 'a paid day off on a different day, as a substitute.',
      optionalRules:
        'Employers <em>may</em> observe optional holidays as well, but this is case by case. Legally speaking, employers are not obligated to observe them. For most employees, optional holidays are just normal workdays.',
      whyTitle: 'Why do employers observe optional holidays?',
      whyIntro: 'Employers might observe optional holidays for various reasons:',
      collectiveAgreement:
        'If you are unionized, your collective agreement may include optional holidays not legislated by your province',
      businessClosure: 'Some businesses shut down on days that schools and post offices are closed',
      tradition:
        'Businesses may have traditionally observed an optional holiday, and it is now an expectation',
      closing:
        'Optional holidays aren’t automatically guaranteed by law, but they sometimes apply to your specific workplace. Always check with your employer to make sure if optional holidays apply to you.',
      backToTop: 'Back to top',
    },
    province: {
      tableTitle: '{{provinceName}} statutory holidays in {{year}}',
      tableTitleFederal: '{{provinceName}} federal statutory holidays in {{year}}',
      tableHeading: '{{provinceName}} holidays in {{year}}',
      tableHeadingFederal: '{{provinceName}} federal holidays in {{year}}',
      nationalHoliday: 'National holiday',
      federalHoliday: 'Federal holiday',
      federalHolidaysTitle: 'Federal holidays',
      provinceHolidaysTitle: 'Holidays for {{provinceName}}',
      optionalHoliday: 'Optional holiday',
      optional: 'Optional',
      source: 'Source',
      allSources: 'All sources',
      backToTop: 'Back to top',
    },
    provinces: {
      title: 'All regions in Canada',
      documentTitle: 'All regions in Canada — Canada Holidays',
      metaDescription: 'Upcoming stat holidays for all regions in Canada.',
      allHolidays: 'All Canadian holidays',
      federalHolidays: 'Federal statutory holidays',
      federalDescription:
        'The federal government and <a href="{{industriesUrl}}" target="_blank" rel="noopener">federally-regulated industries</a> observe federal holidays instead of provincial holidays.',
      federalMore: 'Find out if federal holidays apply to you',
      links: {
        industries:
          'https://www.canada.ca/en/services/jobs/workplace/federally-regulated-industries.html',
      },
    },
    sources: {
      title: 'All sources',
      documentTitle: 'All sources — Canada Holidays',
      metaDescription:
        'Aggregated sources for Canadian statutory holidays. Canada’s holidays vary by region and industry, so here they are collected in one place.',
      intro:
        'Canada’s holidays vary by region and industry, so here they are in reasonably friendly formats.',
      formatsAside:
        '(I can also offer <a href="{{legislationAnchorUrl}}">unfriendly formats</a> for the holiday scholar.)',
      federalTitle: 'Federally-regulated industries',
      federalHolidays: 'Federal holidays',
      federalDescription: '10 holidays a year, plus Friday afternoons.',
      provincesTitle: 'Provinces and territories',
      provincesDescription: 'Made in Canada, assembled by hand in Ottawa.',
      legislationTitle: 'Public holiday legislation',
      legislationLinkTitle: 'Sources (including legislation) on Github',
      legislationBody:
        'If you’re a legal eagle, I’ve collected <a href="{{legislationUrl}}" title="{{legislationLinkTitle}}" target="_blank" rel="noopener" data-event="true" data-action="all-sources-link" data-label="all-sources-link-canada">links to the relevant legislation per region</a>. Fill yer boots, as they say.',
      backToTop: 'Back to top',
      links: {
        legislation: 'https://github.com/pcraig3/hols#citations',
      },
    },
  },
  routes: {
    ui: {
      canada: {
        documentTitle: 'Canadian statutory holidays in {{year}}',
        metaCurrent:
          'Canada’s next stat holiday is {{holidayName}} on {{date}}. See all {{count}} statutory holidays in Canada in {{year}}.',
        metaYear: 'See all {{count}} statutory holidays in Canada in {{year}}.',
        region: 'Canada',
      },
      province: {
        documentTitle:
          '{{provinceName}} ({{provinceCode}}) statutory holidays in {{year}} — Canada Holidays',
        metaCurrent:
          '{{provinceName}}’s next stat holiday is {{holidayName}} on {{date}}. See all {{count}} statutory holidays in {{provinceName}}, Canada in {{year}}.',
        metaYear: 'See all {{count}} statutory holidays in {{provinceName}}, Canada in {{year}}.',
      },
      federal: {
        documentTitle: 'Federal statutory holidays in Canada in {{year}}',
        metaCurrent:
          'Canada’s next federal stat holiday is {{holidayName}} on {{date}}. See all {{count}} federal statutory holidays in Canada in {{year}}.',
        metaYear: 'See all {{count}} federal statutory holidays in Canada in {{year}}.',
        region: 'Federal',
      },
    },
  },
  components: {
    adBanner: {
      label: 'Advertisement',
      placeholder: 'Advertisement placeholder',
    },
    calButton: {
      addToCalendar: 'Add to your calendar',
    },
    nav: {
      allRegions: 'Regions',
      about: 'About',
      api: 'API',
      feedback: 'Feedback',
      menu: 'Menu',
    },
    nextHoliday: {
      canada: 'Canada’s next {{holidayType}}holiday is',
      federal: 'Canada’s next federal {{holidayType}}holiday is',
      province: '{{regionLabel}} next {{holidayType}}holiday is',
      observed: 'Observed:',
      on: ', on',
    },
    nextHolidayBox: {
      federalWho: 'Find out who gets federal holidays',
    },
    nextYearLink: {
      province: '{{provinceName}} holidays in {{year}}',
      federal: 'Federal holidays in {{year}}',
    },
    observedDateKey: {
      observed: 'Observed:',
      boxingDay:
        'Because Christmas is observed on Monday, {{holidayName}} is pushed to the following Tuesday.',
      afterNewYears:
        'Because New Year’s is observed on Monday, the {{holidayName}} is pushed to the following Tuesday.',
      closestMonday: '{{holidayName}} is observed on the Monday closest to {{date}}.',
      weekend: 'When {{holidayName}} falls on a weekend, it is observed the following Monday.',
    },
    observingProvinces: {
      nationalHoliday: 'National holiday',
      observedInOne: 'Observed in',
      observedInMany: 'Observed in',
      observedFederally: 'Observed by',
      federalIndustries: 'federal industries',
      listMiddleSeparator: ', ',
      listTwoSeparator: ' and ',
      listLastSeparator: ', and ',
      andFederalOne: ' and by',
      andFederalMany: ', and by',
    },
    provincePicker: {
      viewByRegion: 'View by region',
      see: 'See',
      nationwide: 'Nationwide',
      federal: 'Federal',
      viewByYear: 'View by year',
      holidaysFor: 'holidays for',
      submit: 'Submit',
      regions: {
        AB: 'Alberta',
        BC: 'British Columbia',
        MB: 'Manitoba',
        NB: 'New Brunswick',
        NL: 'Newfoundland and Labrador',
        NS: 'Nova Scotia',
        NT: 'Northwest Territories',
        NU: 'Nunavut',
        ON: 'Ontario',
        PE: 'Prince Edward Island',
        QC: 'Quebec',
        SK: 'Saskatchewan',
        YT: 'Yukon',
      },
    },
    provinceTitle: {
      title: 'Holidays in {{year}}',
      federalTitle: 'Federal holidays in {{year}}',
    },
    skipLink: {
      main: 'Skip to main content',
    },
  },
  dates: {
    relative: {
      today: 'That’s today!',
      tomorrow: 'That’s tomorrow!',
      future: 'That’s in {{distance}}',
    },
  },
  ics: {
    federal: 'Federal',
    federalIndustries: 'federal industries',
    nationalHoliday: 'National holiday',
    notNationalHoliday: 'This is not a national holiday; it may not be observed in your region',
    observedBy: 'Observed by {{regions}}.',
    observedOn: 'Observed: {{date}}',
    and: 'and',
  },
  utils: {
    richSnippets: {
      canada: 'Canada’s next holiday',
      federal: 'Canada’s next federal holiday',
      province: 'Next holiday in {{region}}',
    },
  },
}
