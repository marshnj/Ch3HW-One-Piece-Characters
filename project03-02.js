/*    JavaScript 7th Edition
      Chapter 3
      Project 03-02

      Application to generate a slide gallery
      Author: Nick Marsh
      Date:   9/14/2025

      Filename: project03-02.js
*/

let captions = new Array(14);
captions[0]="Monkey D. Luffy is the captain of the Straw Hat Pirates";
captions[1]="Roronoa Zoro is a swordsman who uses up to three swords";
captions[2]="Nami is an accomplished cartographer"; 
captions[3]="Usopp is a gifted inventor, painter, and sculptor"; 
captions[4]="Sanji is a first-rate cook and has a kick-based fighting style"; 
captions[5]="Tony Tony Chopper is an anthropomorphic reindeer and doctor";
captions[6]="Nico Robin is an archaeologist";
captions[7]="Franky born as Cutty Flam is a cyborg";
captions[8]="Brook is a musician";
captions[9]="Jimbei is a whale shark-type fish-man";
captions[10]="Pirate Empress Boa Hancock is the current captain of the Kuja Pirates ";
captions[11]="Dragon is the father of Monkey D. Luffy";
captions[12]="Mr. 2 Bon Kurei is a former Baroque Works officer agent";
captions[13]="Red-Haired Shanks is the chief of the Red Hair Pirates";

let htmlCode = "";
for(i = 0; i < captions.length; i++)
{
   htmlCode += "<figure>";
   htmlCode += "<img alt='' src='slide" + i + ".jpg' />";
   htmlCode += "<figcaption>" + captions[i] + "</figcaption>";
   htmlCode += "</figure>";   
}
      document.getElementById("gallery").innerHTML = htmlCode;