import { useState } from "react";
import { FlatList, View, Text, TextInput, StyleSheet } from "react-native";

const TAREAS = [
  { id: "1", texto: "Aprender FlatList", hecho: true },
  { id: "2", texto: "Hacer la calculadora", hecho: true },
  { id: "3", texto: "Publicar la app", hecho: false },
];

function ItemTarea({ item }) {
  return (
    <View style={styles.item}>
      <Text style={[styles.texto, item.hecho && styles.textoDone]}>
        {item.hecho ? "✅" : "⬜"} {item.texto}
      </Text>
    </View>
  );
}

function Separador() {
  return <View style={styles.separador} />;
}

function ListaVacia() {
  return (
    <View style={styles.vacia}>
      <Text style={styles.vaciaTxt}>No hay tareas 🎉</Text>
    </View>
  );
}

export default function App() {
  const [tareas, setTareas] = useState([]);

  return (
    <View style={styles.pantalla}>
      <Text style={styles.titulo}>Mis Tareas</Text>
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemTarea item={item} />}
        ItemSeparatorComponent={Separador}
        ListEmptyComponent={ListaVacia}
        contentContainerStyle={{ flexGrow: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#F2F2F7",
    paddingTop: 60,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  item: {
    backgroundColor: "white",
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  texto: {
    fontSize: 16,
    color: "#1C1C1E",
  },
  textoDone: {
    textDecorationLine: "line-through",
    color: "#8E8E93",
  },
  separador: {
    height: 1,
    backgroundColor: "#E5E5EA",
    marginLeft: 20,
  },
  vacia: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  vaciaTxt: {
    fontSize: 18,
    color: "#8E8E93",
  },
});

// import {
//   Button,
//   Pressable,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
//   FlatList,
// } from "react-native";

// const PRODUCTOS = [
//   { id: "1", nombre: "Zapatillas Air Max", precio: 89999 },
//   { id: "2", nombre: "Remera Básica", precio: 12500 },
//   { id: "3", nombre: "Jean Slim", precio: 34000 },
//   { id: "4", nombre: "Zapatillas Air Max", precio: 89999 },
//   { id: "5", nombre: "Remera Básica", precio: 12500 },
//   { id: "6", nombre: "Jean Slim", precio: 34000 },
//   { id: "7", nombre: "Zapatillas Air Max", precio: 89999 },
//   { id: "8", nombre: "Remera Básica", precio: 12500 },
//   { id: "9", nombre: "Jean Slim", precio: 34000 },
//   { id: "10", nombre: "Zapatillas Air Max", precio: 89999 },
//   { id: "11", nombre: "Remera Básica", precio: 12500 },
//   { id: "12", nombre: "Jean Slim", precio: 34000 },
//   { id: "13", nombre: "Zapatillas Air Max", precio: 89999 },
//   { id: "14", nombre: "Remera Básica", precio: 12500 },
//   { id: "15", nombre: "Jean Slim", precio: 34000 },
//   // ... podría tener miles de items
// ];

// function ListaProductos() {
//   return (
//     <FlatList
//       data={PRODUCTOS}
//       keyExtractor={(item) => item.id}
//       renderItem={({ item }) => (
//         <View style={styles.card}>
//           <Text style={styles.nombre}>{item.nombre}</Text>
//           <Text style={styles.precio}>${item.precio.toLocaleString()}</Text>
//         </View>
//       )}
//       horizontal={false}
//     />
//   );
// }

// export default function HomeScreen() {
//   return (
//     <View style={{ flex: 1, flexDirection: "column" }}>
//       {/* Header — ocupa solo lo necesario */}
//       <View style={{ backgroundColor: "#007AFF", paddingVertical: 50 }}>
//         <Text style={{ color: "white", fontSize: 18 }}>Header</Text>
//       </View>

//       {/* Contenido — flex: 1 = ocupa todo el espacio restante */}
//       <View
//         style={{
//           flex: 1,
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//       >
//         <ListaProductos />
//         {/* NO SE USA */}
//         {/* <Button
//           title="Presioname"
//           onPress={() => console.log("presionado")}
//           color="#007AFF"
//         /> */}
//         {/* CLASICO */}
//         {/* <TouchableOpacity
//           style={styles.boton}
//           onPress={() => console.log("toque")}
//           activeOpacity={0.7} // qué tan transparente al presionar (default: 0.2)
//         >
//           <Text style={styles.textoBoton}>Guardar</Text>
//         </TouchableOpacity> */}
//         {/* EL MODERNO */}
//         {/* <Pressable
//           onPress={() => console.log("press")}
//           onLongPress={() => console.log("long press")}
//           style={({ pressed }) => [
//             styles.boton,
//             pressed && styles.botonPresionado, // estilo condicional
//           ]}
//         >
//           {({ pressed }) => (
//             <Text style={[styles.texto, pressed && { color: "#aaa" }]}>
//               {pressed ? "Soltame..." : "Presioname"}
//             </Text>
//           )}
//         </Pressable> */}
//       </View>

//       {/* Footer — ocupa solo lo necesario */}
//       <View style={{ backgroundColor: "#f0f0f0", padding: 16 }}>
//         <Text>Footer</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   contenedor: {
//     flex: 1,
//     backgroundColor: "#f0f0f0",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   titulo: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   boton: {
//     backgroundColor: "#007AFF",
//     padding: 14,
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   botonPresionado: {
//     backgroundColor: "#005BBB",
//     transform: [{ scale: 0.97 }],
//   },
//   texto: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   card: {
//     backgroundColor: "white",
//     padding: 16,
//     marginHorizontal: 16,
//     marginVertical: 6,
//     borderRadius: 12,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   nombre: {
//     fontSize: 15,
//     fontWeight: "500",
//   },
//   precio: {
//     fontSize: 15,
//     color: "#007AFF",
//     fontWeight: "600",
//   },
// });
