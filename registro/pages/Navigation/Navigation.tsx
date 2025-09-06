import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Users from "../Users/Users";
import Registro from "../Registro/Registro";

const Stack = createStackNavigator();

function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Users">
        <Stack.Screen
          name="Users"
          component={Users}
          options={{
            headerLeft: () => null,
          }}
        />
        <Stack.Screen
          name="Registro"
          component={Registro}
          options={{
            title: "Formulario de Usuários",
            headerStyle: {
              backgroundColor: "#ed145b",
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
              fontSize: 20,
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigation;
