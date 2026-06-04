import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TelaCadastro from "../screens/AddExpenseScreen";
import TelaInicial from "../screens/HomeScreen";

const Pilha = createNativeStackNavigator();

export default function Rotas() {
  return (
    <NavigationContainer>
      <Pilha.Navigator
        initialRouteName="HomeScreen"
        screenOptions={{
          headerStyle: { backgroundColor: "#660099" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Pilha.Screen
          name="HomeScreen"
          component={TelaInicial}
          options={{ title: "Meus Gastos" }}
        />
        <Pilha.Screen
          name="AddExpenseScreen"
          component={TelaCadastro}
          options={{ title: "Novo Gasto" }}
        />
      </Pilha.Navigator>
    </NavigationContainer>
  );
}
