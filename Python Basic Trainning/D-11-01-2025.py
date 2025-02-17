''' OOP '''

''' inheritance '''
# class Car:
#     def __init__(self, brand, model):
#         self.brand = brand
#         self.model = model

#     def get_branch(self):
#         return self.brand + " !"
    
#     def full_name(self):
#         return f"{self.brand} {self.model}"

# class ElectricCar(Car):
#     def __init__(self, brand, model, battery_size):
#         super().__init__(brand, model)
#         self.battery_size = battery_size
    

# my_car = ElectricCar("Tesla", "Model S", "85kWh")
# print(my_car.full_name())
# print(my_car.model)
# print(my_car.battery_size)


''' Encapsulation '''
class Car:
    def __init__(self, brand, model):
        self.__brand = brand
        self.model = model

    def get_branch(self):
        return self.__brand + " !"
    
    def full_name(self):
        return f"{self.__brand} {self.model}"

class ElectricCar(Car):
    def __init__(self, brand, model, battery_size):
        super().__init__(brand, model)
        self.battery_size = battery_size
    
my_car = ElectricCar("Tesla", "Model S", "85kWh")
print(my_car.full_name())
# print(my_car.__brand)
print(my_car.get_branch())


''' plymorphism '''

class Car:
    def __init__(self, brand, model):
        self.__brand = brand
        self.model = model

    def get_branch(self):
        return self.__brand + " !"
    
    def full_name(self):
        return f"{self.__brand} {self.model}"

    def fuel_type(self):
        return "Petrol or Diesel! or hybrid"

class ElectricCar(Car):
    def __init__(self, brand, model, battery_size):
        super().__init__(brand, model)
        self.battery_size = battery_size

    def fuel_type(self):
        return "Electric Charge!"
    
car = Car("Tata","safari")
print(car.fuel_type())

my_car = ElectricCar("Tesla", "Model S", "85kWh")
print(my_car.full_name())
# print(my_car.__brand)
print(my_car.fuel_type())


''' property decorator '''
# class Circle:
#     def __init__(self, radius):
#         self._radius = radius

#     @property
#     def radius(self):
#         return self._radius

#     @property
#     def area(self):
#         return 3.14 * (self._radius ** 2)

# circle = Circle(5)

# print(circle.radius)
# print(circle.area)
    


''' Student Management '''

# Create
# Edit
# Transaction
# Check mark