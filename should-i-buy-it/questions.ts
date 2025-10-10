import { QuestionNode } from "./types";

export const questions: Record<string, QuestionNode> = {
    Q1 : {
        text: "En as-tu vraiment besoin ?", 
        options : {
            oui: "Q2",
            non: "R1",
        },
    },
    Q2 : {
        text: "En as-tu besoin maintenant ?", 
        options : {
            oui: "Q3",
            non: "R2",
        },
    },
    Q3 : {
        text: "As-tu déjà un objet similaire ?", 
        options : {
            oui: "Q4",
            non: "Q7",
        },
    },
    Q4 : {
        text: "Cet objet est-il en bon état ?", 
        options : {
            oui: "Q5",
            non: "Q6",
        },
    },
    Q5 : {
        text: "Penses-tu le donner ou le vendre avant le nouvel achat ?", 
        options : {
            oui: "Q7",
            non: "R3",
        },
    },
    Q6 : {
        text: "Peux-tu le réparer ?", 
        options : {
            oui: "R4",
            non: "Q7",
        },
    },
    Q7 : {
        text: "Vas-tu t'en servir souvent ?", 
        options : {
            oui: "Q10",
            non: "Q8",
        },
    },
    Q8 : {
        text: "Peux-tu le fabriquer toi-même ?", 
        options : {
            oui: "R5",
            non: "Q9",
        },
    },
    Q9 : {
        text: "Peux-tu l'emprunter ou le louer ?", 
        options : {
            oui: "R6",
            non: "Q10",
        },
    },
    Q10 : {
        text: "Cet achat vaut X€, soit XH de travail. Penses-tu qu'il en vaille la peine ?", 
        options : {
            oui: "Q11",
            non: "R7",
        },
    },
    Q11 : {
        text: "Cet achat est-il en accord avec tes valeurs ?",
        subtext: "Conditions de fabrication, impact écologique, éthique, matériaux utilisés, ce que la marque soutient...", 
        options : {
            oui: "Q12",
            non: "R8",
        },
    },
    Q12 : {
        text: "Peux-tu l'acheter sans risque pour ton budget ?", 
        options : {
            oui: "R9",
            non: "Q13",
        },
    },
    Q13 : {
        text: "Peux-tu l'obtenir d'occasion ou de seconde main ?", 
        options : {
            oui: "R10",
            non: "Q14",
        },
    },
    Q14: {
        text: "Peux-tu le subdiviser en plusieurs achats ?", 
        options : {
            oui: "R11",
            non: "R12",
        },
    }
}