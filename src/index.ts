let age: number = 17;

let name: string = "Abdullah";

let shouldGoSwimming: boolean = true;

let anyDataType: any = 6;

anyDataType = "Abdullah";

let unknownDatatype: unknown = 5;

unknownDatatype = "abdullah";

console.log(age);

// let book: null = "abdullah";

// let ubook: undefined = "abdullah";

// const book1: string = "book 1";
// const book2: string = "book 2";
// const book3: string = "book 3";

// const library: string[] = [book1, book2, book3];

enum Direction {
  Up,
  Down,
  Left,
  Right,
}

let move: Direction = Direction.Down;

let id: number | string = 1;

id = "1";

enum Gender {
  Female,
  Male,
}

let gender2: Gender = Gender.Male;

let gender: "male" | "female";

gender = "male";
gender = "female";

// move = "1";

type Book = {
  id: number;
  name: string;
  isPremium: boolean;
  description?: string;
};

interface Librarian {
  name: string;
  age: number;
}

const book1: Book = {
  id: 1,
  name: "Book 1",
  isPremium: false,
  description: "This is book 1",
};

const abdullah: Librarian = {
  name: "Abdullah",
  age: 27,
};

const library: (Book | Librarian)[] = [book1, abdullah];

function add(num1: number, num2: number): number {
  return num1 + num2;
}

const addArrow = (num1: number, num2: number): number => {
  return num1 + num2;
};

const renderLibrary = (library: (Book | Librarian)[], name?: string): void => {
  // render library here
};

renderLibrary(library);
