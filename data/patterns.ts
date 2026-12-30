
export const patterns = [
  {
    id: 1,
    slug: "singleton",
    title: "Singleton",
    category: "creational",
    description:
      "Le Singleton garantit qu'une classe possède une seule instance et fournit un point d'accès global à cette instance.",
    problem:
      "Certaines applications nécessitent une seule instance d'un objet partagé. Créer plusieurs instances peut provoquer des incohérences ou une consommation inutile de ressources.",
    principle:
      "Le Singleton contrôle la création de son instance en utilisant un constructeur privé et une méthode statique qui retourne toujours la même instance.",
    codeExample: `class Singleton {
        private static instance: Singleton;

        private constructor() {}

        static getInstance(): Singleton {
            if (!Singleton.instance) {
            Singleton.instance = new Singleton();
            }

            return Singleton.instance;
        }
    }

      const first = Singleton.getInstance();
      const second = Singleton.getInstance();

      console.log(first === second); // true`,
    advantages: [
      "Garantit une seule instance de la classe.",
      "Fournit un point d'accès centralisé.",
      "Évite la création répétée d'objets.",
    ],
    disadvantages: [
      "Peut introduire un état global.",
      "Rend les tests unitaires plus difficiles.",
      "Crée un couplage entre les composants.",
    ],
    useCases: [
      "Gestion d'une configuration globale.",
      "Gestion d'une connexion partagée.",
      "Gestion d'un service de journalisation.",
    ],
  },

  {
    id: 2,
    slug: "factory-method",
    title: "Factory Method",
    category: "creational",
    description:
      "Le Factory Method définit une méthode de création d'objets tout en laissant les sous-classes décider du type d'objet à instancier.",
    problem:
      "Lorsque le code crée directement plusieurs types d'objets, il devient difficile à modifier et dépend fortement des classes concrètes.",
    principle:
      "Le pattern délègue la création des objets à des méthodes spécifiques afin de séparer leur instanciation de leur utilisation.",
    codeExample: `interface Transport {
  deliver(): string;
}

class Truck implements Transport {
  deliver() {
    return "Livraison par camion";
  }
}

class Ship implements Transport {
  deliver() {
    return "Livraison par bateau";
  }
}

function createTransport(type: string): Transport {
  if (type === "truck") return new Truck();
  if (type === "ship") return new Ship();

  throw new Error("Type inconnu");
}

const transport = createTransport("truck");
console.log(transport.deliver());`,
    advantages: [
      "Sépare la création de l'utilisation des objets.",
      "Facilite l'ajout de nouveaux types.",
      "Réduit le couplage avec les classes concrètes.",
    ],
    disadvantages: [
      "Peut augmenter le nombre de classes.",
      "Ajoute une certaine complexité au projet.",
      "Nécessite une organisation claire des créateurs.",
    ],
    useCases: [
      "Création de différents moyens de transport.",
      "Génération de différents types de documents.",
      "Création de notifications selon leur type.",
    ],
  },

  {
    id: 3,
    slug: "adapter",
    title: "Adapter",
    category: "structural",
    description:
      "L'Adapter permet de faire collaborer deux interfaces incompatibles sans modifier leur code existant.",
    problem:
      "Un système doit utiliser une classe ou un service dont l'interface ne correspond pas à celle attendue par l'application.",
    principle:
      "L'Adapter agit comme un intermédiaire qui transforme les appels d'une interface en appels compatibles avec une autre interface.",
    codeExample: `interface NewPrinter {
  print(text: string): string;
}

class OldPrinter {
  printOld(message: string): string {
    return "Ancienne imprimante : " + message;
  }
}

class PrinterAdapter implements NewPrinter {
  constructor(private printer: OldPrinter) {}

  print(text: string): string {
    return this.printer.printOld(text);
  }
}

const printer = new PrinterAdapter(new OldPrinter());
console.log(printer.print("Bonjour"));`,
    advantages: [
      "Permet de réutiliser du code existant.",
      "Facilite l'intégration de services incompatibles.",
      "Évite de modifier les classes originales.",
    ],
    disadvantages: [
      "Ajoute une classe intermédiaire.",
      "Peut augmenter la complexité du système.",
      "Nécessite une bonne compréhension des interfaces.",
    ],
    useCases: [
      "Intégration d'une API externe.",
      "Utilisation d'une ancienne bibliothèque.",
      "Compatibilité entre différents systèmes.",
    ],
  },

  {
    id: 4,
    slug: "decorator",
    title: "Decorator",
    category: "structural",
    description:
      "Le Decorator permet d'ajouter dynamiquement des fonctionnalités à un objet sans modifier sa classe d'origine.",
    problem:
      "Ajouter plusieurs fonctionnalités à une classe peut entraîner la création de nombreuses sous-classes et rendre le code difficile à maintenir.",
    principle:
      "Le Decorator enveloppe un objet dans un autre objet qui respecte la même interface afin d'ajouter des comportements supplémentaires.",
    codeExample: `interface Coffee {
  cost(): number;
}

class SimpleCoffee implements Coffee {
  cost(): number {
    return 10;
  }
}

class MilkDecorator implements Coffee {
  constructor(private coffee: Coffee) {}

  cost(): number {
    return this.coffee.cost() + 3;
  }
}

const coffee = new MilkDecorator(new SimpleCoffee());

console.log(coffee.cost()); // 13`,
    advantages: [
      "Ajoute des fonctionnalités sans modifier la classe initiale.",
      "Permet de combiner plusieurs comportements.",
      "Respecte le principe ouvert/fermé.",
    ],
    disadvantages: [
      "Peut multiplier le nombre de petits objets.",
      "Rend la structure parfois difficile à comprendre.",
      "L'ordre des décorateurs peut influencer le résultat.",
    ],
    useCases: [
      "Ajout de fonctionnalités à une interface utilisateur.",
      "Ajout de fonctionnalités à un flux de données.",
      "Gestion de fonctionnalités optionnelles.",
    ],
  },

  {
    id: 5,
    slug: "observer",
    title: "Observer",
    category: "behavioral",
    description:
      "L'Observer définit une relation entre un objet observé et plusieurs observateurs qui sont automatiquement informés de ses changements.",
    problem:
      "Plusieurs objets doivent être informés lorsqu'un autre objet change d'état, sans créer de dépendances directes entre eux.",
    principle:
      "L'objet observé maintient une liste d'observateurs et les notifie automatiquement lorsqu'un événement se produit.",
    codeExample: `interface Observer {
  update(message: string): void;
}

class User implements Observer {
  constructor(private name: string) {}

  update(message: string): void {
    console.log(this.name + " : " + message);
  }
}

class NewsPublisher {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  notify(message: string): void {
    this.observers.forEach(observer => observer.update(message));
  }
}

const publisher = new NewsPublisher();
publisher.subscribe(new User("Alice"));
publisher.subscribe(new User("Bob"));

publisher.notify("Nouvelle publication disponible !");`,
    advantages: [
      "Réduit le couplage entre les objets.",
      "Permet de notifier plusieurs observateurs.",
      "Facilite la gestion des événements.",
    ],
    disadvantages: [
      "Peut générer de nombreuses notifications.",
      "L'ordre des notifications n'est pas toujours garanti.",
      "Les observateurs doivent être correctement supprimés.",
    ],
    useCases: [
      "Systèmes de notifications.",
      "Gestion des événements dans une interface.",
      "Mise à jour automatique de données.",
    ],
  },

  {
    id: 6,
    slug: "strategy",
    title: "Strategy",
    category: "behavioral",
    description:
      "Le Strategy permet de définir plusieurs algorithmes et de les rendre interchangeables selon les besoins.",
    problem:
      "Lorsqu'une classe contient plusieurs algorithmes conditionnels, le code devient difficile à maintenir et à faire évoluer.",
    principle:
      "Chaque algorithme est encapsulé dans une classe qui respecte une même interface. Le contexte peut utiliser différentes stratégies sans modifier son fonctionnement principal.",
    codeExample: `interface PaymentStrategy {
  pay(amount: number): string;
}

class CardPayment implements PaymentStrategy {
  pay(amount: number): string {
    return "Paiement par carte : " + amount + " DH";
  }
}

class CashPayment implements PaymentStrategy {
  pay(amount: number): string {
    return "Paiement en espèces : " + amount + " DH";
  }
}

class PaymentContext {
  constructor(private strategy: PaymentStrategy) {}

  execute(amount: number): string {
    return this.strategy.pay(amount);
  }
}

const payment = new PaymentContext(new CardPayment());
console.log(payment.execute(200));`,
    advantages: [
      "Permet de changer facilement d'algorithme.",
      "Évite les longues conditions.",
      "Facilite l'ajout de nouvelles stratégies.",
    ],
    disadvantages: [
      "Augmente le nombre de classes.",
      "Le client doit connaître les stratégies disponibles.",
      "Peut être inutile pour des comportements simples.",
    ],
    useCases: [
      "Différentes méthodes de paiement.",
      "Différents algorithmes de tri.",
      "Différentes méthodes de calcul ou de réduction.",
    ],
  },
];
