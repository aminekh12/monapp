import { createDrawerNavigator } from "@react-navigation/drawer";
import TodoListFetchScreen from "../screens/TodoListFetchScreen";
import TodoListOfflineScreen from "../screens/TodoListOfflineScreen";

const Drawer = createDrawerNavigator();

export default function AppDrawer() {
  return (
    <Drawer.Navigator initialRouteName="Tâches API">
      <Drawer.Screen
        name="Tâches API"
        component={TodoListFetchScreen}
        options={{ title: "📡 Tâches (API)" }}
      />
      <Drawer.Screen
        name="Tâches Offline"
        component={TodoListOfflineScreen}
        options={{ title: "💾 Tâches (Offline)" }}
      />
    </Drawer.Navigator>
  );
}
