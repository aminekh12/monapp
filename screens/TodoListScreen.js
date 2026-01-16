import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { addTodo } from "../store/todosSlice";

export default function TodoListScreen({ navigation }) {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  useEffect(() => {
    if (todos.length === 0) {
      dispatch(addTodo({ id: 1, title: "Faire les courses" }));
      dispatch(addTodo({ id: 2, title: "Sortir le chien" }));
      dispatch(addTodo({ id: 3, title: "Coder une app RN" }));
    }
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={todos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Détails", {
                id: item.id,
                title: item.title,
              })
            }
          >
            <Text style={{ fontSize: 18, padding: 10 }}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
