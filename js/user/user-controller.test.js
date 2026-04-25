const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

  // Tarea 2: 2 pruebas para findByEmail()
test('findByEmail() debe encontrar al usuario existente', () => {
    let email = "santiago@generation.org";
    // El usuario ya fue agregado en los tests anteriores porque userController es global
    expect(userController.findByEmail(email).email).toBe(email);
});

test('findByEmail() debe ser undefined si el correo no existe', () => {
    expect(userController.findByEmail("noexiste@test.com")).toBeUndefined();
});


test('findById() debe encontrar al usuario por su ID', () => {
    let id = 1234;
    expect(userController.findById(id).id).toBe(id);
});

test('findById() debe ser undefined si el ID no existe', () => {
    expect(userController.findById(99999)).toBeUndefined();
});


test('remove() no debe fallar ni alterar la lista si el usuario no existe', () => {
    let userFalso = new User(0, "Nadie", "nadie@test.com");
    const totalAntes = userController.getUsers().length;
    userController.remove(userFalso);
    const totalDespues = userController.getUsers().length;
    
    expect(totalDespues).toBe(totalAntes); // La lista sigue igual
});

