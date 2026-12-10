// Glaces protéinées au Ninja CREAMi Swirl (mode Scoop, on mange dans le pot).
// 1 recette = 1 pot = 1 collation. À préparer la veille : 24 h de congélation.
// Macros calculées par nutOf() à partir de NUT (valeurs indicatives, étiquettes et Ciqual).
(function(){
var ING=window.ING,NUT=window.NUT=window.NUT||{};
var PZ="https://www.prozis.com/fr/fr";
[
 ["laitecr",{n:"Lait écrémé",r:"Frais",u:"ml",p:1.0},[33,3.3,4.8,0.1]],
 ["bamande",{n:"Boisson amande sans sucre",r:"Épicerie",u:"ml",p:2.5},[13,0.5,0,1.1]],
 ["ygrec0",{n:"Yaourt grec nature 0 %",r:"Frais",u:"g",p:5.0},[54,10.3,3,0]],
 ["xanthane",{n:"Gomme xanthane",r:"Épicerie",u:"g",p:30,s:1},[181,6.6,0,0]],
 ["erythritol",{n:"Érythritol (facultatif)",r:"Épicerie",u:"g",p:10,s:1},[0,0,0,0]],
 ["dpraline",{n:"Prozis Yummy Drops Praliné",r:"Prozis & AM Nutrition",u:"gouttes",p:6,s:1,brand:PZ},[0,0,0,0]],
 ["dvanille",{n:"Prozis Yummy Drops Vanille",r:"Prozis & AM Nutrition",u:"gouttes",p:6,s:1,brand:PZ},[0,0,0,0]],
 ["dcaramel",{n:"Prozis Yummy Drops Caramel",r:"Prozis & AM Nutrition",u:"gouttes",p:6,s:1,brand:PZ},[0,0,0,0]],
 ["dcookie",{n:"Prozis Yummy Drops Cookies et Crème",r:"Prozis & AM Nutrition",u:"gouttes",p:6,s:1,brand:PZ},[0,0,0,0]],
 ["speculos",{n:"Biscuits spéculos",r:"Épicerie",u:"pc",p:0.08},[30,0.3,4.5,1.2]],
 ["oreo",{n:"Oreo",r:"Épicerie",u:"pc",p:0.12},[53,0.6,7.6,2.3]],
 ["noisette",{n:"Noisettes torréfiées",r:"Épicerie",u:"g",p:18},[650,15,7,62]]
].forEach(function(x){if(!ING[x[0]])ING[x[0]]=x[1];if(!NUT[x[0]])NUT[x[0]]=x[2]});

// Étapes communes. Yummy Drops comptés en gouttes (prix pour 1000 gouttes ≈ un flacon de 50 ml).
function base(mix,taste){return [
 mix+" Pendant que le mixeur tourne, ajoute 1/4 de cuillère à café rase de gomme xanthane en pluie (jamais plus de 1/2, sinon ça devient gluant).",
 taste+" Laisse reposer la base 5 min.",
 "Verse dans le pot Swirl sans dépasser le trait MAX FILL, ferme avec le couvercle.",
 "Congèle bien à plat pendant 24 h."]}
var SORTIE="Sors le pot et laisse-le 5 à 10 min sur le plan de travail (ou passe l'extérieur 30 secondes sous l'eau chaude, couvercle fermé, puis essuie).";
var TURBINE=["Retire le couvercle, mets le pot dans le bol extérieur et verrouille le bol sur la machine.",
 "Mode Scoop, puis programme Light Ice Cream.",
 "Si c'est poudreux ou friable : 1 à 2 cuillères à soupe de lait et RE-SPIN."];
function mixin(what){return "Creuse un trou d'environ 4 cm jusqu'au fond du pot, mets-y "+what+", puis lance MIX-IN."}
var FIN="Mange directement dans le pot. S'il en reste : lisse la surface, referme et recongèle à plat (relance Light Ice Cream la fois suivante).";
var GOUT="Goûte : la base doit paraître un peu trop sucrée et parfumée, le froid atténue le goût. Pas d'érythritol : quelques gouttes de plus.";
var U=["Ninja CREAMi Swirl + pot Swirl","Mixeur plongeant"];
var NJ={mode:"Scoop",prog:"Light Ice Cream"};
var DESC="1 pot = 1 collation (ou 2 demi-pots). À préparer la veille : 24 h de congélation.";

window.RECIPES.push(
{id:"nj_vanille",t:"snack",nj:NJ,n:"Glace protéinée vanille (Ninja)",m:10,tags:["recup"],desc:DESC,u:U,
 i:[["laitecr",300],["skyr",100],["whey",25],["xanthane",1],["erythritol",15],["dvanille",15]],
 s:base("Mixe le lait écrémé, le skyr, la whey, une pincée de sel et l'érythritol.","Ajoute 15 gouttes de Yummy Drops Vanille (et 1/2 c. à café d'extrait de vanille si tu veux). "+GOUT)
  .concat([SORTIE],TURBINE,[FIN])},
{id:"nj_yaourt",t:"snack",nj:NJ,n:"Glace au yaourt (Ninja)",m:10,tags:["recup"],desc:DESC+" Sans whey ni arôme : le vrai goût du yaourt.",u:U,
 i:[["ygrec0",200],["skyr",150],["lait",100],["xanthane",1],["erythritol",25]],
 s:base("Mixe le yaourt grec, le skyr, le lait, une pincée de sel et l'érythritol.","Goûte : ça doit avoir le goût d'un yaourt bien sucré.")
  .concat([SORTIE],TURBINE,[FIN])},
{id:"nj_bueno",t:"snack",nj:NJ,n:"Glace protéinée façon Kinder Bueno (Ninja)",m:10,tags:["recup"],desc:DESC,u:U,
 i:[["bamande",300],["skyr",100],["whey",25],["xanthane",1],["erythritol",15],["dpraline",12],["dvanille",4],["noisette",5]],
 s:base("Mixe la boisson d'amande, le skyr, la whey, une pincée de sel et l'érythritol.","Ajoute 12 gouttes de Praliné et 4 gouttes de Vanille. "+GOUT)
  .concat([SORTIE],TURBINE,[mixin("les noisettes concassées"),FIN])},
{id:"nj_speculos",t:"snack",nj:NJ,n:"Glace protéinée spéculos (Ninja)",m:10,tags:["recup"],desc:DESC,u:U,
 i:[["bamande",300],["skyr",100],["whey",25],["speculos",1],["epices",1],["xanthane",1],["erythritol",15],["dcaramel",10]],
 s:base("Mixe la boisson d'amande, le skyr, la whey, le spéculos, 1/2 c. à café de cannelle, une pincée de sel et l'érythritol jusqu'à ce que le biscuit soit dissous.","Ajoute 10 gouttes de Caramel (ou Cookies et Crème). "+GOUT)
  .concat([SORTIE],TURBINE,[FIN])},
{id:"nj_oreo",t:"snack",nj:NJ,n:"Glace protéinée Oreo (Ninja)",m:10,tags:["recup"],desc:DESC,u:U,
 i:[["bamande",300],["skyr",100],["whey",25],["xanthane",1],["erythritol",15],["dcookie",10],["oreo",1]],
 s:base("Mixe la boisson d'amande, le skyr, la whey, une pincée de sel et l'érythritol.","Ajoute 10 gouttes de Cookies et Crème (ou Vanille). "+GOUT)
  .concat([SORTIE],TURBINE,[mixin("l'Oreo concassé"),FIN])},
{id:"nj_cookie",t:"snack",nj:NJ,n:"Glace protéinée cookie dough (Ninja)",m:15,tags:["recup"],desc:DESC,u:U.concat(["Micro-ondes"]),
 i:[["bamande",300],["skyr",100],["whey",35],["xanthane",1],["erythritol",15],["dvanille",6],["dcaramel",6],["avoine",10],["choco",5]],
 s:base("Mixe la boisson d'amande, le skyr, 25 g de whey, 2 pincées de sel et l'érythritol.","Ajoute 6 gouttes de Vanille et 6 gouttes de Caramel. "+GOUT)
  .concat(["Le jour J, pâte à cookie : mixe les 10 g d'avoine en farine, passe-la 30 secondes au micro-ondes (la farine crue ne se mange pas telle quelle) et laisse refroidir.",
   "Mélange-la avec les 10 g de whey restants et un filet de lait pour obtenir une pâte malléable, ajoute le chocolat noir haché, forme de petites billes et mets-les 15 min au congélateur.",
   SORTIE],TURBINE,[mixin("les billes de pâte"),FIN])}
);
})();
