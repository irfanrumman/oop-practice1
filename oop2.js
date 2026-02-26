class Person {
  msg1(msg) {
    console.log(`%c ${msg}`, "color: green; font-size: 20px");
  }
  error(msg) {
    console.log(`%c ${msg}`, "color: red; font-size: 20px");
  }
}
const per = new Person();
per.msg1("Sucsessfully done");
per.error(" I am en error");
