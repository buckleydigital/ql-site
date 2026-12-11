// Click-through funnel examples. Any survey mockup marked data-demo="<trade>"
// becomes a working example of that trade's survey: tap an answer and the next
// question slides in, with the same branching as the live funnels (solar is a
// copy of the es-funnels survey). The contact step at the end is locked: it's
// an example, so nothing can be typed in or sent.
//
// Works with both mockup styles on the site: .mk-survey (examples.css) and
// .fx-survey (funnel-example.css). The static markup inside the element is
// the no-JS fallback and is replaced on load.
//
// Pages with a trade switcher call FunnelDemo.set(surveyEl, trade).
(function () {
  'use strict';

  var OWN = { k: 'Your property', h: 'Do you own the property?', dq: 'Renting',
    o: [['Own outright', 'Yes, I own it'], ['Mortgaged', "I'm buying / mortgaged"], ['Renting', 'No, I rent']] };
  function when(k, v) { return function (q) { return function (A) { return A[k] === v && (!q || q(A)); }; }; }

  var SOLAR_Q = {
    interest: { k: "Let's get started", h: 'What are you interested in?',
      o: [['Solar', 'Solar panels'], ['Battery', 'Battery storage'], ['Solar + Battery', 'Solar + battery'], ['Not sure', "Not sure yet, I'd like advice"]] },
    has_battery: { k: 'Your current setup', h: 'Do you currently have a battery?', o: [['Yes', 'Yes'], ['No', 'No']] },
    bill_range: { k: 'Your power bill', h: "What's your average quarterly electricity bill?",
      o: [['Under $300', 'Under $300', 'under $100/mo'], ['$300 to $600', '$300 to $600', '$100–200/mo'], ['$600 to $1,000', '$600 to $1,000', '$200–330/mo'], ['Over $1,000', 'Over $1,000', 'over $330/mo']] },
    ownership: OWN,
    timeframe: { k: 'Almost done', h: 'When are you looking to go ahead?',
      o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
  };
  var SITE_VISIT = {
    contactH: 'Great news, you qualify for a free site visit. Where should we reach you?',
    cta: 'Book My Free Site Visit', goal: 'your free site visit is next',
    upload: ', can upload their power bill', uploadField: 'Upload your latest bill (optional)',
    renter: 'Free site visits are for homeowners. Renters are screened out here, so they never reach your phone.'
  };
  var QUOTE = {
    contactH: "Great, you're all set for a free quote. Where should we send it?",
    cta: 'Get My Free Quote', goal: 'your quote is next', upload: '', uploadField: '',
    renter: 'Quotes are for homeowners. Renters are screened out here, so they never reach your phone.'
  };
  function ext(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

  var FUNNELS = {
    solar: ext(SITE_VISIT, { q: SOLAR_Q,
      order: ['interest', 'has_battery', 'bill_range', 'ownership', 'timeframe'] }),
    // Battery retrofit: the solar survey without "What are you interested in?"
    battery: ext(SITE_VISIT, { q: SOLAR_Q,
      order: ['has_battery', 'bill_range', 'ownership', 'timeframe'] }),
    hvac: ext(QUOTE, {
      order: ['need', 'install', 'zones', 'ductwork', 'ownership', 'timeframe'],
      q: {
        need: { k: "Let's get started", h: 'What do you need?',
          o: [['Split system', 'Split system', 'one or two rooms'], ['Ducted', 'Ducted', 'the whole home'], ['Replace existing', 'Replace existing', 'an old system'], ['Not sure', 'Not sure', "we'll advise"]] },
        install: { k: 'The job', h: 'Is this a new install or replacing an old system?', o: [['New install', 'New install'], ['Replacing', 'Replacing an old system']] },
        zones: { k: 'Your home', h: 'How many rooms or zones?', o: [['1 room', '1 room'], ['2 to 3', '2 to 3 rooms'], ['4 to 5', '4 to 5 rooms'], ['Whole home', 'Whole home (6+)']] },
        ductwork: { k: 'Your home', h: 'Is there existing ductwork?', when: when('need', 'Ducted')(), o: [['Yes', 'Yes'], ['No', 'No'], ['Not sure', 'Not sure']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want it installed?',
          o: [['ASAP', 'As soon as possible'], ['Within a month', 'Within a month'], ['1 to 3 months', '1 to 3 months'], ['Researching', 'Just researching for now']] }
      } }),
    bathroom: ext(QUOTE, {
      order: ['what', 'count', 'layout', 'budget', 'ownership', 'timeframe'],
      q: {
        what: { k: "Let's get started", h: 'What are you renovating?',
          o: [['Full bathroom', 'Full bathroom'], ['Ensuite', 'Ensuite'], ['Partial update', 'Partial update'], ['Bathroom + laundry', 'Bathroom + laundry']] },
        count: { k: 'The job', h: 'How many bathrooms?', o: [['1', '1 bathroom'], ['2', '2 bathrooms'], ['3+', '3 or more']] },
        layout: { k: 'The job', h: 'Is the layout changing?',
          o: [['Same layout', 'Keeping the same layout'], ['Moving fixtures', 'Moving the shower, toilet or vanity'], ['Not sure', 'Not sure yet']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $15k', 'Under $15k'], ['$15k to $25k', '$15k to $25k'], ['$25k to $40k', '$25k to $40k'], ['$40k+', '$40k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } }),
    roofing: ext(QUOTE, {
      contactH: 'Great, you qualify for a free roof inspection. Where should we reach you?',
      cta: 'Book My Free Inspection', upload: ', can upload photos of the roof', uploadField: 'Upload photos of your roof (optional)',
      order: ['need', 'material', 'leaking', 'age', 'storeys', 'ownership', 'timeframe'],
      q: {
        need: { k: "Let's get started", h: 'What does your roof need?',
          o: [['Leak repair', 'Leak repair', 'fix it fast'], ['Restoration', 'Restoration', 'clean, repair, recoat'], ['Replacement', 'Replacement', 'incl. tile to metal'], ['Not sure', 'Not sure', 'we inspect it free']] },
        material: { k: 'Your roof', h: "What's your roof made of?", o: [['Concrete tile', 'Concrete tile'], ['Terracotta tile', 'Terracotta tile'], ['Metal', 'Metal (Colorbond)'], ['Not sure', 'Not sure']] },
        leaking: { k: 'Your roof', h: 'Is it leaking right now?', o: [['Yes', 'Yes, actively'], ['Heavy rain', 'Only in heavy rain'], ['No', 'No']] },
        age: { k: 'Your roof', h: 'Roughly how old is the roof?', o: [['Under 15 years', 'Under 15 years'], ['15 to 30 years', '15 to 30 years'], ['Over 30 years', 'Over 30 years'], ['Not sure', 'Not sure']] },
        storeys: { k: 'Your home', h: 'How many storeys is the home?', o: [['Single', 'Single storey'], ['Double', 'Double storey'], ['Three+', 'Three or more']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want it done?',
          o: [['ASAP', 'As soon as possible'], ['Within 4 weeks', 'Within 4 weeks'], ['1 to 3 months', '1 to 3 months'], ['Researching', 'Just researching for now']] }
      } }),
    // Bathrooms (the 'reno' key is the bathroom example on the site).
    reno: ext(QUOTE, {
      order: ['which', 'size', 'layout', 'built', 'budget', 'ownership', 'timeframe'],
      q: {
        which: { k: "Let's get started", h: 'Which bathroom is it?',
          o: [['Main bathroom', 'Main bathroom', 'full or partial'], ['Ensuite', 'Ensuite', 'new or existing'], ['Second bathroom', 'Second bathroom', 'or powder room'], ['Several', 'Several', 'more than one']] },
        size: { k: 'The job', h: 'How big is the job?', o: [['Full renovation', 'Full renovation, strip-out'], ['Partial update', 'Partial update'], ['Not sure', 'Not sure yet']] },
        layout: { k: 'The job', h: 'Is the layout changing?', o: [['Same layout', 'Keeping the layout'], ['Moving things', 'Moving the shower, bath or toilet'], ['Not sure', 'Not sure']] },
        built: { k: 'Your home', h: 'Roughly when was it built?', o: [['Before 1980', 'Before 1980'], ['1980 to 2000', '1980 to 2000'], ['After 2000', 'After 2000'], ['Not sure', 'Not sure']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $20k', 'Under $20k'], ['$20k to $35k', '$20k to $35k'], ['$35k to $50k', '$35k to $50k'], ['$50k+', '$50k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } }),
    kitchen: ext(QUOTE, {
      order: ['what', 'layout', 'benchtop', 'built', 'budget', 'ownership', 'timeframe'],
      q: {
        what: { k: "Let's get started", h: 'What kind of kitchen job is it?',
          o: [['Full renovation', 'Full renovation', 'new kitchen'], ['Layout change', 'Layout change', 'or open plan'], ['Refresh', 'Refresh', 'doors, benchtops'], ['Not sure', 'Not sure', 'help me decide']] },
        layout: { k: 'The job', h: 'Is the layout changing?', o: [['Same layout', 'Keeping the layout'], ['Adding an island', 'Adding an island'], ['Opening up', 'Opening up to the living area'], ['Not sure', 'Not sure']] },
        benchtop: { k: 'The job', h: 'What benchtop are you thinking?', o: [['Stone', 'Engineered or natural stone'], ['Laminate', 'Laminate'], ['Timber', 'Timber'], ['Not sure', 'Not sure yet']] },
        built: { k: 'Your home', h: 'Roughly when was it built?', o: [['Before 1980', 'Before 1980'], ['1980 to 2000', '1980 to 2000'], ['After 2000', 'After 2000'], ['Not sure', 'Not sure']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $25k', 'Under $25k'], ['$25k to $50k', '$25k to $50k'], ['$50k to $80k', '$50k to $80k'], ['$80k+', '$80k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } }),
    decking: ext(QUOTE, {
      contactH: 'Great, you qualify for a free measure and design. Where should we reach you?',
      cta: 'Book My Free Measure', upload: ', can upload photos of the area', uploadField: 'Upload photos of the area (optional)',
      order: ['what', 'size', 'material', 'budget', 'ownership', 'timeframe'],
      q: {
        what: { k: "Let's get started", h: 'What are you looking to build?',
          o: [['Deck', 'Deck', 'timber or composite'], ['Pergola', 'Pergola', 'or patio cover'], ['Patio', 'Patio', 'paved or concrete'], ['Deck + pergola', 'Deck + pergola', 'the full outdoor area']] },
        size: { k: 'The job', h: 'Roughly how big is the area?', o: [['Under 20 m²', 'Under 20 m²'], ['20 to 40 m²', '20 to 40 m²'], ['40 to 60 m²', '40 to 60 m²'], ['Not sure', 'Not sure']] },
        material: { k: 'The job', h: 'What material are you thinking?', o: [['Hardwood', 'Hardwood timber'], ['Composite', 'Composite'], ['Treated pine', 'Treated pine'], ['Not sure', 'Not sure yet']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $10k', 'Under $10k'], ['$10k to $25k', '$10k to $25k'], ['$25k to $40k', '$25k to $40k'], ['$40k+', '$40k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } }),
    painting: ext(QUOTE, {
      order: ['what', 'property', 'storeys', 'budget', 'ownership', 'timeframe'],
      q: {
        what: { k: "Let's get started", h: 'What needs painting?',
          o: [['Exterior', 'Exterior', 'walls, trims, eaves'], ['Interior', 'Interior', 'walls and ceilings'], ['Both', 'Inside and out', 'the whole home'], ['Roof', 'Roof', 'restoration and recoat']] },
        property: { k: 'Your property', h: 'What type of property is it?', o: [['House', 'House'], ['Townhouse', 'Townhouse'], ['Apartment', 'Apartment'], ['Commercial', 'Commercial']] },
        storeys: { k: 'Your property', h: 'How many storeys?', o: [['Single', 'Single storey'], ['Double', 'Double storey'], ['Three+', 'Three or more']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $5k', 'Under $5k'], ['$5k to $10k', '$5k to $10k'], ['$10k to $20k', '$10k to $20k'], ['$20k+', '$20k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } }),
    pools: ext(QUOTE, {
      contactH: 'Great, you qualify for a free site assessment. Where should we reach you?',
      cta: 'Book My Free Assessment', upload: ', can upload photos of the yard', uploadField: 'Upload photos of your yard (optional)',
      order: ['what', 'type', 'access', 'budget', 'ownership', 'timeframe'],
      q: {
        what: { k: "Let's get started", h: 'What are you looking for?',
          o: [['New pool', 'New pool', 'in-ground'], ['Renovation', 'Renovation', 'resurface or retile'], ['Plunge pool', 'Plunge pool', 'small yard'], ['Not sure', 'Not sure', 'help me decide']] },
        type: { k: 'The job', h: 'What type of pool?', when: when('what', 'New pool')(), o: [['Concrete', 'Concrete'], ['Fibreglass', 'Fibreglass'], ['Not sure', 'Not sure yet']] },
        access: { k: 'Your yard', h: 'How is access to the backyard?', o: [['Good', 'Good, side access'], ['Tight', 'Tight, narrow side'], ['Not sure', 'Not sure']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $50k', 'Under $50k'], ['$50k to $80k', '$50k to $80k'], ['$80k to $120k', '$80k to $120k'], ['$120k+', '$120k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } }),
    landscaping: ext(QUOTE, {
      contactH: 'Great, you qualify for a free site visit. Where should we reach you?',
      cta: 'Book My Free Site Visit', upload: ', can upload photos of the yard', uploadField: 'Upload photos of your yard (optional)',
      order: ['what', 'size', 'budget', 'ownership', 'timeframe'],
      q: {
        what: { k: "Let's get started", h: 'What kind of landscaping job is it?',
          o: [['Full makeover', 'Full makeover', 'front or back yard'], ['Retaining walls', 'Retaining walls', 'and levelling'], ['Turf + gardens', 'Turf and gardens', 'beds, planting'], ['Paving', 'Paving', 'paths and entertaining']] },
        size: { k: 'Your yard', h: 'Roughly how big is the yard?', o: [['Small', 'Small, under 100 m²'], ['Medium', 'Medium, 100 to 300 m²'], ['Large', 'Large, over 300 m²'], ['Not sure', 'Not sure']] },
        budget: { k: 'Your budget', h: "What's your budget?", o: [['Under $10k', 'Under $10k'], ['$10k to $25k', '$10k to $25k'], ['$25k to $50k', '$25k to $50k'], ['$50k+', '$50k+']] },
        ownership: OWN,
        timeframe: { k: 'Almost done', h: 'When do you want to start?',
          o: [['ASAP', 'As soon as possible'], ['1 to 3 months', 'Within 1 to 3 months'], ['3 to 6 months', '3 to 6 months'], ['Researching', 'Just researching for now']] }
      } })
  };
  FUNNELS.decks = FUNNELS.decking;
  FUNNELS.renovation = FUNNELS.renovations = FUNNELS.bathroom = FUNNELS.bathrooms = FUNNELS.reno;
  FUNNELS.kitchens = FUNNELS.kitchen;

  // The two mockup styles: class names and option markup.
  var CHECK = '<div class="mk-opt-check"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>';
  var SKINS = {
    mk: { head: 'mk-survey-head', step: 'mk-survey-step', bar: 'mk-survey-bar', fill: 'mk-survey-fill', q: 'mk-survey-q',
      opts: 'mk-survey-opts', opt: 'mk-opt', on: 'selected', cont: 'mk-survey-continue', motive: 'ml-motive',
      optHtml: function (l, s, ic) { return CHECK + (ic || '') + '<div class="mk-opt-lbl">' + l + '</div>' + (s ? '<div class="ml-sub">' + s + '</div>' : ''); } },
    fx: { head: 'fx-sv-head', step: 'fx-sv-step', bar: 'fx-sv-bar', fill: 'fx-sv-fill', q: 'fx-sv-q',
      opts: 'fx-opts', opt: 'fx-opt', on: 'on', cont: 'fx-go', motive: 'fx-motive',
      optHtml: function (l, s, ic) { return (ic || '') + '<b>' + l + '</b>' + (s ? '<span>' + s + '</span>' : ''); } }
  };

  // Line icon above each answer (the survey shows answers as a grid of tiles).
  // Keyed by answer value; budget and bill questions use money tiers by position.
  var ICONS = {
    'Solar': '<rect x="3" y="7" width="18" height="11" rx="1" transform="skewX(-12) translate(2 0)"/><path d="M7.5 7l-1.6 11M13 7l-1.6 11M4.3 12.5h16"/><path d="M12 18v3M9 21h6"/>',
    'Battery': '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/><path d="M7 10v4M10.5 10v4"/>',
    'Solar + Battery': '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.8 3.8l1 1M11.2 11.2l1 1M3.8 12.2l1-1M11.2 4.8l1-1"/><rect x="12" y="14" width="9" height="6" rx="1.2"/><path d="M22.5 16.3v1.4"/><path d="M15 16v2"/>',
    'Not sure': '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.3-2.4 3.6"/><path d="M12 17h.01"/>',
    'Yes': '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
    'No': '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    'Own outright': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    'Mortgaged': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12 11v6M13.8 12.3c-.3-.6-1-.9-1.8-.9-1 0-1.8.5-1.8 1.3 0 1.8 3.7.9 3.7 2.7 0 .8-.8 1.3-1.9 1.3-.9 0-1.6-.4-1.9-1"/>',
    'Renting': '<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M16 6l3 3M14 8l2 2"/>',
    'ASAP': '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    '1 to 3 months': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    '3 to 6 months': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="15" cy="16" r="3" fill="#fff"/><path d="M15 14.7V16l.9.8"/>',
    'Researching': '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    'Split system': '<rect x="3" y="5" width="18" height="8" rx="2"/><path d="M6 10h12"/><path d="M8 16v2M12 16v3M16 16v2"/>',
    'Ducted': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><rect x="8.5" y="13" width="7" height="4" rx=".5"/><path d="M10.8 13v4M13.2 13v4"/>',
    'Replace existing': '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/>',
    'Replacing': '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/>',
    'New install': '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    '1 room': '<rect x="6" y="3" width="12" height="18" rx="1"/><circle cx="15" cy="12" r=".9" fill="currentColor"/>',
    '2 to 3': '<rect x="3" y="5" width="8" height="15" rx="1"/><rect x="13" y="5" width="8" height="15" rx="1"/>',
    '4 to 5': '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
    'Whole home': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    'Within a month': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    'Within 4 weeks': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    'Main bathroom': '<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 3.6-1.2"/><path d="M8 19l-1 2M16 19l1 2"/>',
    'Ensuite': '<path d="M5 3h5a4 4 0 0 1 4 4v1"/><path d="M10 8h8"/><path d="M12 12v1M15 12v1M18 12v1M13 15.5v1M16 15.5v1M14 19v1M17 19v1"/>',
    'Second bathroom': '<path d="M3 10h18"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 3v4M10 3h4"/>',
    'Several': '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
    'Full renovation': '<path d="M14.5 3.5l6 6-3 3-6-6z"/><path d="M11.5 6.5L3 15l3 3 8.5-8.5"/>',
    'Partial update': '<rect x="4" y="3" width="13" height="6" rx="1"/><path d="M17 6h3v5h-8v3"/><rect x="10" y="14" width="4" height="7" rx="1"/>',
    'Refresh': '<rect x="4" y="3" width="13" height="6" rx="1"/><path d="M17 6h3v5h-8v3"/><rect x="10" y="14" width="4" height="7" rx="1"/>',
    'Same layout': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
    'Moving things': '<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
    'Moving fixtures': '<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
    'Layout change': '<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
    'Before 1980': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M16 7V3.5h2.5v5.5"/><path d="M10 20v-5h4v5"/>',
    '1980 to 2000': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><rect x="9" y="12" width="6" height="4" rx=".5"/>',
    'After 2000': '<path d="M3 21h18"/><rect x="5" y="9" width="9" height="12"/><path d="M14 13h5v8"/><path d="M5 9l9-4"/><path d="M8 13h3M8 17h3"/>',
    'Leak repair': '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
    'Restoration': '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
    'Replacement': '<path d="M2 13l10-9 10 9"/><path d="M6 11v9h12v-9"/><path d="M9.5 16.5a2.5 2.5 0 1 0 .7-1.8M9.5 14v2.5H12"/>',
    'Concrete tile': '<path d="M3 7a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0"/><path d="M3 12a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0"/><path d="M3 17a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0"/>',
    'Terracotta tile': '<path d="M3 8c1.5-3 4.5-3 6 0s4.5 3 6 0 4.5-3 6 0"/><path d="M3 13c1.5-3 4.5-3 6 0s4.5 3 6 0 4.5-3 6 0"/><path d="M3 18c1.5-3 4.5-3 6 0s4.5 3 6 0 4.5-3 6 0"/>',
    'Metal': '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 4v16M11 4v16M15 4v16M19 4v16"/>',
    'Heavy rain': '<path d="M7 15a4.5 4.5 0 1 1 1.2-8.8A6 6 0 0 1 19 8.5a3.5 3.5 0 0 1-1 6.5"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/>',
    'Under 15 years': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l2 2"/>',
    '15 to 30 years': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 1"/>',
    'Over 30 years': '<path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
    'Single': '<path d="M3 21h18"/><path d="M5 21v-8l7-5 7 5v8"/><path d="M10 21v-4h4v4"/>',
    'Double': '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M5 14h14"/><path d="M10 21v-4h4v4M9 9.5h2M13 9.5h2"/>',
    'Three+': '<path d="M3 21h18"/><rect x="6" y="3" width="12" height="18"/><path d="M6 9h12M6 15h12M9 6h2M13 6h2M9 12h2M13 12h2"/>',
    'Adding an island': '<path d="M3 5h18"/><path d="M3 5v4M21 5v4"/><rect x="6" y="12" width="12" height="5" rx="1"/><path d="M8 17v3M16 17v3"/>',
    'Opening up': '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    'Stone': '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 18M15 3l-3 18"/>',
    'Laminate': '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
    'Timber': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10c4 2 8-2 12 0s6 1 6 1M3 15c4 2 8-2 12 0s6 1 6 1"/>'
  };
  var TIERS = ['<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>','<rect x="3" y="8" width="16" height="10" rx="2"/><path d="M6 5h15v10"/><circle cx="11" cy="13" r="2"/>','<rect x="2" y="10" width="15" height="9" rx="2"/><path d="M5 7h14v9M8 4h14v9"/><circle cx="9.5" cy="14.5" r="1.8"/>','<path d="M12 3v18"/><path d="M16.5 7.5c-.7-1.4-2.4-2.3-4.5-2.3-2.6 0-4.5 1.4-4.5 3.4 0 4.6 9.4 2.4 9.4 7 0 2-2 3.4-4.9 3.4-2.3 0-4.1-1-4.8-2.6"/>'];
  function icon(qid, v, i) {
    var p = (qid === 'bill_range' || qid === 'budget') ? TIERS[Math.min(i, TIERS.length - 1)] : ICONS[v];
    return p ? '<i class="fxd-ic" aria-hidden="true"><svg viewBox="0 0 24 24">' + p + '</svg></i>' : '';
  }
  var ARROW = '<svg viewBox="0 0 16 16" class="fxd-arr"><path d="M2 8h12M9 4l4 4-4 4"/></svg>';

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function Demo(root) {
    var self = this;
    this.root = root;
    this.S = root.classList.contains('fx-survey') ? SKINS.fx : SKINS.mk;
    var S = this.S;
    root.classList.add('fxd');
    root.setAttribute('aria-label', 'Interactive example of the survey funnel. Tap through it.');
    root.innerHTML =
      '<div class="' + S.head + '"><span class="' + S.step + '" data-r="step"></span><button type="button" class="fxd-back" data-r="back" hidden>&larr; Back</button></div>' +
      '<div class="' + S.bar + '"><div class="' + S.fill + '" data-r="fill"></div></div>' +
      '<div class="fxd-body" data-r="body" aria-live="polite"></div>' +
      '<div class="' + S.motive + '" data-r="motive"></div>';
    function r(n) { return root.querySelector('[data-r="' + n + '"]'); }
    this.el = { step: r('step'), back: r('back'), fill: r('fill'), body: r('body'), motive: r('motive') };
    this.lock = false;

    this.el.body.addEventListener('click', function (e) { self.click(e); });
    this.el.body.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('[data-r="text"]')) { e.preventDefault(); var c = self.el.body.querySelector('[data-cont]'); if (c) c.click(); }
    });
    this.el.back.addEventListener('click', function () { self.back(); });

    // Never let the mockup's hero scroll sideways (it clips a wide glow).
    var hero = root.closest('.mk-hero, .fx-hero');
    if (hero) hero.addEventListener('scroll', function () { if (hero.scrollLeft) hero.scrollLeft = 0; });

    this.hint();
    this.set(root.getAttribute('data-demo'));
  }

  Demo.prototype.set = function (trade) {
    this.F = FUNNELS[trade] || FUNNELS.solar;
    this.A = {}; this.hist = []; this.cur = this.F.order[0];
    this.render();
  };
  Demo.prototype.active = function (id) { var q = this.F.q[id]; return !!q && (!q.when || q.when(this.A)); };
  Demo.prototype.path = function () {
    var self = this;
    return this.F.order.filter(function (id) { return self.active(id); }).concat(['contact']);
  };
  Demo.prototype.nextOf = function (id) {
    var q = this.F.q[id];
    if (q && q.dq && this.A[id] === q.dq) return 'renter';
    var o = this.F.order, i = o.indexOf(id) + 1;
    for (; i < o.length; i++) if (this.active(o[i])) return o[i];
    return 'contact';
  };
  Demo.prototype.go = function (to) { this.hist.push(this.cur); this.cur = to; this.render(); };
  Demo.prototype.back = function () { if (this.lock || !this.hist.length) return; this.cur = this.hist.pop(); this.render(); };

  Demo.prototype.click = function (e) {
    var b = e.target.closest('button'), self = this, A = this.A;
    if (!b || this.lock || b.disabled) return;
    if (b.hasAttribute('data-v')) {
      A[this.cur] = b.getAttribute('data-v');
      // Changing an earlier answer drops the follow-ups that no longer apply.
      this.F.order.forEach(function (id) { if (!self.active(id)) delete A[id]; });
      this.el.body.querySelectorAll('.' + this.S.opt).forEach(function (o) {
        var on = o === b; o.classList.toggle(self.S.on, on); o.setAttribute('aria-pressed', on);
      });
      this.lock = true;
      setTimeout(function () { self.lock = false; self.go(self.nextOf(self.cur)); }, 300);
    } else if (b.hasAttribute('data-cont')) {
      var t = this.el.body.querySelector('[data-r="text"]');
      A[this.cur] = t ? t.value.trim().slice(0, 40) : '';
      this.go(this.nextOf(this.cur));
    } else if (b.hasAttribute('data-skip')) {
      A[this.cur] = ''; this.go(this.nextOf(this.cur));
    } else if (b.hasAttribute('data-back')) {
      this.back();
    } else if (b.hasAttribute('data-again')) {
      this.set(this.root.getAttribute('data-demo'));
    }
  };

  Demo.prototype.render = function () {
    var S = this.S, F = this.F, A = this.A, cur = this.cur, el = this.el;
    var p = this.path(), pos = p.indexOf(cur) + 1, total = p.length - 1, q = F.q[cur], h = '';
    var renter = cur === 'renter';
    el.fill.style.width = renter ? '100%' : Math.max(6, Math.round((pos - 1) / p.length * 100)) + '%';
    el.step.textContent = renter ? 'Done' : (cur === 'contact' ? 'Last step' : 'Question ' + pos + ' of ' + total);
    el.back.hidden = this.hist.length === 0;
    var Q = function (t) { return '<div class="' + S.q + '">' + t + '</div>'; };
    var cont = function (attr, label) { return '<button type="button" class="' + S.cont + '" ' + attr + '>' + label + '</button>'; };

    if (q && q.text) {
      h = '<div class="fxd-kick">' + q.k + '</div>' + Q(q.h) + '<div class="fxd-help">' + q.help + '</div>' +
        '<label class="fxd-help fxd-lbl">' + q.text.label + '<input class="fxd-in" data-r="text" type="text" maxlength="40" placeholder="' + q.text.ph + '" value="' + esc(A[cur] || '') + '"></label>' +
        '<div class="fxd-row"><button type="button" class="fxd-skip" data-skip>Skip</button>' + cont('data-cont', 'Continue ' + ARROW) + '</div>';
    } else if (q) {
      h = '<div class="fxd-kick">' + q.k + '</div>' + Q(q.h) + (q.help ? '<div class="fxd-help">' + q.help + '</div>' : '') +
        '<div class="' + S.opts + ' fxd-grid">' + q.o.map(function (o, i) {
          var sel = A[cur] === o[0];
          return '<button type="button" class="' + S.opt + (sel ? ' ' + S.on : '') + '" data-v="' + esc(o[0]) + '" aria-pressed="' + sel + '">' + S.optHtml(o[1], o[2], icon(cur, o[0], i)) + '</button>';
        }).join('') + '</div>';
    } else if (cur === 'contact') {
      h = '<div class="fxd-kick">Last step</div>' + Q(F.contactH) +
        '<div class="fxd-lock"><div class="fxd-fields" aria-hidden="true">' +
          '<span class="fxd-in full">Full name</span><span class="fxd-in">Mobile</span><span class="fxd-in">Email</span>' +
          '<span class="fxd-in">Suburb</span><span class="fxd-in">Postcode</span>' + (F.uploadField ? '<span class="fxd-in full">' + F.uploadField + '</span>' : '') +
        '</div><div class="fxd-note"><b>This is just an example</b><span>On your funnel, this is where the homeowner leaves their name, mobile, email, suburb and postcode' + F.upload + ', and the lead lands with you.</span></div></div>' +
        '<div class="fxd-row">' + cont('disabled aria-disabled="true"', F.cta) + '</div>' +
        '<div class="fxd-center"><button type="button" class="fxd-again" data-again>Start the example again</button></div>';
    } else if (renter) {
      h = '<div class="fxd-end">' + Q('Thanks for your interest!') + '<p>' + F.renter + '</p><button type="button" class="fxd-again" data-back>Picked the wrong option? Go back</button></div>';
    }
    el.body.innerHTML = '<div class="fxd-pane">' + h + '</div>';
    var left = total - pos + 1;
    el.motive.textContent = (cur === F.order[0] && !this.hist.length) ? 'Try it: tap an answer' :
      renter ? 'Example only, nothing is sent' :
      cur === 'contact' ? 'Example only, nothing can be entered or sent' :
      (left <= 1 ? 'Last question · ' : left + ' questions left · ') + F.goal;
  };

  // "Test it out" arrow. Beside the mockup when there's empty space to its
  // left; otherwise a tab on the survey card's top edge.
  Demo.prototype.hint = function () {
    var root = this.root, mock = root.closest('.mk-mockup, .fx-site');
    if (!mock) return;
    var wrap = document.createElement('div');
    wrap.className = 'fxd-wrap';
    mock.parentNode.insertBefore(wrap, mock);
    wrap.appendChild(mock);
    var hint = document.createElement('div');
    hint.className = 'fxd-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = '<span class="fxd-txt">Test it out<small>Tap through the real survey</small></span>' +
      '<svg class="fxd-a-side" viewBox="0 0 56 34"><path d="M3 4c10 18 26 24 46 22"/><path d="M42 19l8 7-9 6"/></svg>' +
      '<svg class="fxd-a-down" viewBox="0 0 12 12"><path d="M6 1v9M2 6.5 6 10.5 10 6.5"/></svg>';
    wrap.appendChild(hint);
    var side = null;
    function emptyLeft(wr) {
      var y = Math.min(Math.max(wr.top + wr.height / 2, 80), innerHeight - 80);
      if (y < wr.top || y > wr.bottom) return null;           // can't tell from here
      for (var x = wr.left - 20; x >= wr.left - 200; x -= 60) {
        var e = document.elementFromPoint(x, y);
        if (e && !e.contains(wrap)) return false;              // other content there
      }
      return true;
    }
    function place() {
      var wr = wrap.getBoundingClientRect(), sv = root.getBoundingClientRect();
      if (!wr.width) return;
      if (wr.left < 230) side = false;
      else { var e = emptyLeft(wr); if (e !== null) side = e; else if (side === null) return; }
      hint.classList.toggle('side', side);
      hint.classList.toggle('tab', !side);
      if (side) { hint.style.left = ''; hint.style.top = (sv.top - wr.top + 28) + 'px'; }
      else { hint.style.left = (sv.left - wr.left + sv.width / 2) + 'px'; hint.style.top = (sv.top - wr.top - hint.offsetHeight / 2) + 'px'; }
      hint.classList.add('on');
    }
    this.place = place;
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { if (es[0].isIntersecting) place(); }, { threshold: [0, 0.25, 0.5, 1] }).observe(wrap);
    if (window.ResizeObserver) new ResizeObserver(place).observe(wrap);
    window.addEventListener('resize', place);
    window.addEventListener('load', place);
    place();
  };

  var demos = [];
  function init() {
    document.querySelectorAll('[data-demo]').forEach(function (el) { if (!el._fxd) { el._fxd = new Demo(el); demos.push(el._fxd); } });
  }
  window.FunnelDemo = {
    set: function (el, trade) {
      if (!el || !el._fxd) return;
      el.setAttribute('data-demo', trade);
      el._fxd.set(trade);
      if (el._fxd.place) el._fxd.place();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
