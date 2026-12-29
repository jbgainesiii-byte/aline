// Everything Aline or Johnny will need to change lives here.
window.SITE={
  phone:"",      // Aline's business number, digits only, like "2485550100". Turns on the "Text it to Aline" button.
  email:"",      // Aline's business email. Turns on the "Email it to Aline" button.
  endpoint:"",   // Optional: a form service address. When set, requests send by themselves.
  web:"",        // The site's address once it has one. The codes on the labels point here.

  // Aline's photos and video. Leave one empty and its marked spot stays on the page.
  portrait:"",   // Standing in the kitchen, facing the camera, background removed (PNG or WebP). Top of the site.
  video:"",      // 30 seconds of her talking, like "img/aline.mp4".
  poster:"",     // A still from that video.
  pressing:"",   // Her at the press or cutting fruit.
  talking:"",    // Her on the phone with a customer.

  book:"book/The-First-Thing.pdf",

  // The four juices she presses in big batches. Mixes are stand-ins until Aline sends hers.
  bases:[
    {id:"beet",  name:"Beet",  mix:["Beet","apple"],               taste:"Earthy and sweet",  wall:"#611e22"},
    {id:"carrot",name:"Carrot",mix:["Carrot","orange"],            taste:"Mellow and sunny",  wall:"#a84618"},
    {id:"kale",  name:"Kale",  mix:["Kale","green apple","cucumber"],taste:"Green and crisp", wall:"#1f4a35"},
    {id:"lemon", name:"Lemon", mix:["Lemon","apple"],              taste:"Sharp and bright",  wall:"#d9a02f",dark:true}
  ],
  // The six finishes. Up to two go in each person's bottle.
  adds:[
    {id:"ginger",   name:"Ginger",   taste:"a warm kick"},
    {id:"lime",     name:"Lime",     taste:"a sharp edge"},
    {id:"mint",     name:"Mint",     taste:"a cool finish"},
    {id:"turmeric", name:"Turmeric", taste:"a deep, peppery warmth"},
    {id:"pineapple",name:"Pineapple",taste:"a soft sweetness"},
    {id:"cayenne",  name:"Cayenne",  taste:"real heat"}
  ],

  // The kitchen screen's math. Every number here is an estimate until Aline weighs a real batch.
  kitchen:{
    bottle:8,        // ounces in a bottle
    spare:.1,        // extra to press, for spills and tasting
    days:3,          // days from pressing to the "drink by" date. Aline sets this with her food inspector.
    share:{beet:{Beets:.55,Apples:.45},carrot:{Carrots:.6,Oranges:.4},kale:{Kale:.25,"Green apples":.4,Cucumbers:.35},lemon:{Lemons:.2,Apples:.8}},
    yield:{Beets:7,Apples:9,Carrots:7.5,Oranges:6.5,Kale:6.5,"Green apples":9,Cucumbers:10.5,Lemons:5,Ginger:5,Limes:5,Turmeric:4.5,Pineapple:7}, // ounces of juice from a pound
    dose:{ginger:["Ginger",.25,"½ tablespoon ginger juice"],lime:["Limes",.5,"1 tablespoon lime juice"],mint:["Mint",0,"6 mint leaves, pressed"],turmeric:["Turmeric",.17,"1 teaspoon turmeric juice"],pineapple:["Pineapple",1,"2 tablespoons pineapple juice"],cayenne:["Cayenne",0,"1 pinch cayenne"]}
  },
  preview:"https://claude.ai/artifact/L3eLXYqgqvDDrnMPdqbUeX", // Where the label codes point until "web" is filled in.

  // Approved words from real customers go in reviews, like {name:"Maya",had:"Beet with mint",words:"..."}.
  reviews:[],
  samples:[
    {name:"First name",had:"Beet, ginger and lime",words:"It tastes like somebody made it for me, because somebody did."},
    {name:"First name",had:"Kale and mint",words:"She remembered I hate celery. I told her that once."},
    {name:"First name",had:"Office drop",words:"My whole office knows what day Aline comes."}
  ]
};
