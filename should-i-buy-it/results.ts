import { ResultNode } from "./types";

export const results: Record<string, ResultNode> = {
    R1: {
        name: "Pas besoin", 
        text: "Il semblerait que tu n'aies pas besoin de l'acheter. Ton achat a été sauvegardé dans la liste des achats abandonnés. Si tu souhaites à nouveau l'acheter dans le futur, tu pourras retenter le questionnaire en cliquant dessus.", 
        type: "NONACHAT"
    }, 
    R2 : {
        name: "Pas urgent",
        text: "Il semblerait que tu n'aies pas besoin de l'acheter tout de suite. Ton achat a été sauvegardé dans la liste des achats à revoir. Tu pourras y déterminer une date de notification afin de retenter le questionnaire plus tard.",
        type: "REFLECHIR"
    },
    R3: {
        name: "Déjà un",
        text: "Il semblerait que tu possèdes déjà quelque chose de similaire. Si tu ne souhaites pas t'en séparer, alors inutile d'en acheter un nouveau. Ton achat a été sauvegardé dans la liste des achats abandonnés.", 
        type: "NONACHAT"
    }, 
    R4: {
        name: "A réparer", 
        text: "Il semblerait que possèdes déjà quelque chose de similaire. Plutôt que de le jeter et d'en acheter un nouveau, il est préférable de le réparer ou de le faire réparer. Cela prolongera sa durée de vie, ce qui est plus écologie et économique. S'il vient à être irréparable, tu pourras toujours retenter le questionnaire. Ton achat a été sauvegardé dans la liste des achats abandonnés.", 
        type: "NONACHAT"
    }, 
    R5: {
        name: "A faire soi-même", 
        text: "Plutôt que de l'acheter neuf, il semblerait que tu puisses le faire toi-même. Si cela ne te demande pas plus de ressources en termes d'argent et de temps, alors c'est préférable. De plus, tu pourras le customiser comme il te plait. Ton achat a été sauvegardé dans la liste des achats abandonnés.", 
        type: "NONACHAT"
    }, 
    R6: {
        name: "Emprunter / Louer", 
        text: "Plutôt que de l'acheter neuf pour s'en servir peu, il est peut-être préférable que tu l'empruntes ou que tu le loues à quelqu'un. C'est plus écologique et économique pour des utilisations très ponctuelles. Ton achat a été sauvegardé dans la liste des achats abandonnés.", 
        type: "NONACHAT"
    },
    R7: {
        name: "Trop cher", 
        text: "Convertir le prix en heures de travail est un bon moyen de se rendre compte de la valeur de l'objet. Il semblerait donc que cet objet soit trop cher pour ce qu'il est. Ton achat a été sauvegardé dans la liste des achats abandonnés.", 
        type: "NONACHAT"
    }, 
    R8: {
        name: "Valeurs incompatibles", 
        text: "Il semblerait que cet objet soit fabriqué dans des conditions qui ne sont pas compatibles avec tes valeurs personnelles. Être en accord avec ses valeurs est un choix difficile mais respectable. Trouver une alternative qui y répondent serait plus approprié. Ton achat a été sauvegardé dans la liste des achats abandonnés. ", 
        type: "NONACHAT"
    }, 
    R9: {
        name: "Achat OK !", 
        text: "Il semblerait que toutes les conditions soient réunies pour concrétiser cet achat. Félicitations. Ton achat a été sauvegardé dans la liste des achats effectués.", 
        type: "ACHAT"
    }, 
    R10: {
        name: "Occasion", 
        text: "Il semblerait qu'effectuer cet achat mettrait en péril ton budget. Il vaut mieux tenter de le trouver d'occasion (Vinted, MarketPlace, vides greniers, friperies...). Ton achat a été sauvegardé dans la liste des achats à revoir. Tu pourras y déterminer une date de notification afin de retenter le questionnaire plus tard si tu n'arrives pas à le trouver.", 
        type: "REFLECHIR"
    }, 
    R11: {
        name: "Diviser les achats", 
        text: "Il semblerait qu'effectuer cet achat en une seule fois mettrait en péril ton budget. S'il t'est possible de fractionner cet achat en plusieurs fois (sans crédit), alors il est préférable de ne pas tout acheter en une fois. Ton achat a été sauvegardé dans la liste des achats à revoir. Tu pourras y déterminer une date de notification afin de retenter le questionnaire plus tard.", 
        type: "REFLECHIR"
    }, 
    R12: {
        name: "Dangereux", 
        text: "Il semblerait qu'effectuer cet achat mettrait en péril ton budget. Il vaut mieux économiser ou trouver une alternative moins chère. Ton achat a été sauvegardé dans la liste des achats abandonnés.", 
        type: "NONACHAT"
    }
}