# 📱 React Native + Expo — Clase 01: Fundamentos

> **Nivel:** Introductorio · **Duración estimada:** 2.5–3 hs · **Prerequisito:** Saber React y JSX básico

---

## Índice

1. [¿Qué es React Native y qué es Expo?](#1-qué-es-react-native-y-qué-es-expo)
2. [UI y "CSS" en React Native — StyleSheet y Flexbox](#2-ui-y-css-en-react-native--stylesheet-y-flexbox)
3. [Tipos de botones — Button, TouchableOpacity, Pressable](#3-tipos-de-botones)
4. [Listas con FlatList](#4-listas-con-flatlist)

---

## 1. ¿Qué es React Native y qué es Expo?

### React Native en una oración

> React Native es un framework de Meta que te permite **escribir componentes en React/JavaScript** y compilarlos a componentes **nativos reales** de iOS y Android. No es una WebView. Es código nativo de verdad.

### La diferencia clave con React web

| Concepto | React (web) | React Native (móvil) |
|---|---|---|
| Contenedor genérico | `<div>` | `<View>` |
| Texto | `<p>`, `<span>`, `<h1>` | `<Text>` |
| Imágenes | `<img>` | `<Image>` |
| Input | `<input>` | `<TextInput>` |
| Scroll | `overflow: scroll` en CSS | `<ScrollView>` |
| CSS | Archivos `.css` | `StyleSheet.create({})` |

**El modelo mental:** *"Mismo React que ya sabrás, pero los elementos HTML no existen. Todo es un componente nativo."*

### ¿Y Expo?

Expo es una **capa de herramientas y librerías** que vive encima de React Native y resuelve las partes incómodas:

```
Tu código (React Native)
       ↓
    Expo SDK           ←  acceso fácil a cámara, notificaciones, GPS, etc.
       ↓
React Native Core
       ↓
  iOS / Android
```

**Sin Expo** tenés que instalar Xcode, Android Studio, configurar SDKs, etc.  
**Con Expo** alcanza con:

```bash
npx create-expo-app@latest mi-app
cd mi-app
npx expo start
```

Luego escaneás el QR con la app **Expo Go** desde tu celular y ya ves tu app en vivo. Zero configuración de entorno nativo.

### ¿Cuándo usar Expo vs React Native puro?

| Situación | Recomendación |
|---|---|
| Aprendizaje, prototipos, apps de producción estándar | **Expo** ✅ |
| Necesitás módulos nativos muy específicos no soportados | React Native puro |
| App para empresa con CI/CD propio | Expo con EAS Build |

> 💡 **Dato:** El 90% de las apps que van a construir en sus carreras pueden hacerse perfectamente con Expo.

---

## 2. UI y "CSS" en React Native — StyleSheet y Flexbox

### No existe el CSS tradicional

En React Native **no hay cascada, no hay selectores, no hay clases globales**. Los estilos son objetos JavaScript que se aplican directamente a cada componente.

```jsx
// ❌ Esto no existe en React Native
<View className="container flex-col gap-4" />

// ✅ Así se hace
<View style={styles.container} />

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    gap: 4,
  }
})
```

### StyleSheet.create — ¿por qué usarlo?

`StyleSheet.create()` no es obligatorio (podés pasar objetos literales), pero tiene ventajas:

1. **Validación en tiempo de desarrollo** — te avisa si escribís una propiedad inválida
2. **Optimización de performance** — los estilos se procesan una sola vez
3. **Autocompletado** — mejor soporte en IDEs

```jsx
import { StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Hola React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
});
```

### Propiedades de estilo más usadas

```js
// Layout
flex: 1
flexDirection: 'row' | 'column'       // eje principal
justifyContent: 'center' | 'space-between' | 'flex-end' ...
alignItems: 'center' | 'flex-start' | 'stretch' ...
gap: 8                                // entre hijos (igual que CSS)
padding: 16
paddingHorizontal: 20
paddingVertical: 10
margin: 8
marginBottom: 16
width: 100 | '50%'
height: 200

// Visual
backgroundColor: '#1a1a1a'
borderRadius: 12
borderWidth: 1
borderColor: '#ddd'
opacity: 0.8
overflow: 'hidden'

// Texto (solo en <Text>)
fontSize: 18
fontWeight: 'bold' | '600' | '400'
color: '#ffffff'
textAlign: 'center'
letterSpacing: 1.2
lineHeight: 24
```

### Flexbox en React Native vs CSS

La gran diferencia: **`flexDirection` por defecto es `'column'`**, no `'row'` como en la web.

```
Web CSS:         flex-direction → row    (horizontal por defecto)
React Native:    flexDirection  → column (vertical por defecto)
```

#### Ejemplo — layout básico de pantalla

```jsx
<View style={{ flex: 1, flexDirection: 'column' }}>
  {/* Header — ocupa solo lo necesario */}
  <View style={{ backgroundColor: '#007AFF', padding: 20 }}>
    <Text style={{ color: 'white', fontSize: 18 }}>Header</Text>
  </View>

  {/* Contenido — flex: 1 = ocupa todo el espacio restante */}
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Contenido principal</Text>
  </View>

  {/* Footer — ocupa solo lo necesario */}
  <View style={{ backgroundColor: '#f0f0f0', padding: 16 }}>
    <Text>Footer</Text>
  </View>
</View>
```

#### Ejemplo — fila de elementos

```jsx
<View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
  <View style={{ flex: 1, backgroundColor: 'red', height: 50 }} />
  <View style={{ flex: 1, backgroundColor: 'green', height: 50 }} />
  <View style={{ flex: 1, backgroundColor: 'blue', height: 50 }} />
</View>
```

#### Kata rápida — StyleSheet y Flexbox ⚡

> Tiempo: 8 minutos

Construí una pantalla con esta estructura:
- Fondo gris oscuro (`#1C1C1E`)
- Un `<View>` centrado (horizontal y vertical) que contenga:
  - Un `<Text>` grande con tu nombre (blanco, 28px, bold)
  - Un `<Text>` chico con tu rol (gris, 14px)
- Separación de 8px entre los dos textos

---

## 3. Tipos de botones

React Native tiene **tres formas principales** de crear elementos presionables, cada una con diferente nivel de control.

### 3.1 `Button` — el más simple

```jsx
import { Button } from 'react-native';

<Button
  title="Presioname"
  onPress={() => console.log('presionado')}
  color="#007AFF"
/>
```

**Pros:** Una línea, muy rápido.  
**Contras:** No se puede customizar el estilo (solo `color`). Se ve diferente en iOS y Android. **No se usa en producción.**

---

### 3.2 `TouchableOpacity` — el clásico

Envuelve **cualquier View/Text/Image** y le agrega interactividad. Al presionar, reduce la opacidad temporalmente.

```jsx
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

<TouchableOpacity
  style={styles.boton}
  onPress={() => console.log('toque')}
  activeOpacity={0.7}   // qué tan transparente al presionar (default: 0.2)
>
  <Text style={styles.textoBoton}>Guardar</Text>
</TouchableOpacity>

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

**Cuándo usarlo:** La gran mayoría de botones custom en apps reales. Es predecible y fácil de customizar.

---

### 3.3 `Pressable` — el moderno y más poderoso

Introducido en React Native 0.64. Da acceso al **estado del press** via render prop, permitiendo estilos dinámicos.

```jsx
import { Pressable, Text, StyleSheet } from 'react-native';

<Pressable
  onPress={() => console.log('press')}
  onLongPress={() => console.log('long press')}
  style={({ pressed }) => [
    styles.boton,
    pressed && styles.botonPresionado,  // estilo condicional
  ]}
>
  {({ pressed }) => (
    <Text style={[styles.texto, pressed && { color: '#aaa' }]}>
      {pressed ? 'Soltame...' : 'Presioname'}
    </Text>
  )}
</Pressable>

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonPresionado: {
    backgroundColor: '#005BBB',
    transform: [{ scale: 0.97 }],
  },
  texto: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

**Props extra de `Pressable`:**

| Prop | Descripción |
|---|---|
| `onPress` | Tap normal |
| `onLongPress` | Mantener presionado |
| `onPressIn` | Cuando el dedo toca |
| `onPressOut` | Cuando el dedo se levanta |
| `hitSlop` | Agranda el área táctil sin cambiar el visual |
| `disabled` | Deshabilita la interacción |

**Cuándo usarlo:** Cuando necesitás feedback visual rico al presionar, o cuando `TouchableOpacity` no alcanza.

---

### Comparativa rápida

| | `Button` | `TouchableOpacity` | `Pressable` |
|---|---|---|---|
| Customización visual | ❌ Casi nula | ✅ Total | ✅ Total |
| Estado del press | ❌ | ❌ | ✅ |
| Complejidad | Mínima | Baja | Media |
| Uso en producción | Raro | Muy común | Creciente |

---

#### Kata rápida — Botones ⚡

> Tiempo: 10 minutos

Crear tres botones en pantalla:
1. Un `Button` nativo con `color="#FF3B30"`
2. Un `TouchableOpacity` con estilo custom (bordes redondeados, color de fondo propio)
3. Un `Pressable` que cambie su `backgroundColor` y haga `scale: 0.95` mientras está presionado

---

## 4. Listas con FlatList

### ¿Por qué no usar `.map()` dentro de un ScrollView?

```jsx
// ⚠️ Funciona pero es ineficiente para listas largas
<ScrollView>
  {data.map(item => <ItemComponent key={item.id} item={item} />)}
</ScrollView>
```

Problema: renderiza **todos** los elementos al mismo tiempo, aunque no sean visibles. Con 1000 items, la app se cuelga.

### `FlatList` — virtualización automática

`FlatList` solo renderiza los elementos que están **visibles en pantalla** + un pequeño buffer. Los demás son destruidos del DOM nativo. Esto se llama **virtualización** o *windowing*.

```jsx
import { FlatList, View, Text, StyleSheet } from 'react-native';

const PRODUCTOS = [
  { id: '1', nombre: 'Zapatillas Air Max', precio: 89999 },
  { id: '2', nombre: 'Remera Básica', precio: 12500 },
  { id: '3', nombre: 'Jean Slim', precio: 34000 },
  // ... podría tener miles de items
];

export default function ListaProductos() {
  return (
    <FlatList
      data={PRODUCTOS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.nombre}>{item.nombre}</Text>
          <Text style={styles.precio}>${item.precio.toLocaleString()}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  nombre: {
    fontSize: 15,
    fontWeight: '500',
  },
  precio: {
    fontSize: 15,
    color: '#007AFF',
    fontWeight: '600',
  },
});
```

### Props más importantes de FlatList

```jsx
<FlatList
  // --- Obligatorias ---
  data={array}                          // el array de datos
  keyExtractor={(item) => item.id}      // key única por item (como key en .map)
  renderItem={({ item, index }) => ...} // qué renderizar por cada item

  // --- Layout ---
  numColumns={2}                        // grid de N columnas
  horizontal={true}                     // scroll horizontal
  ItemSeparatorComponent={() =>         // separador entre items
    <View style={{ height: 1, backgroundColor: '#eee' }} />
  }
  contentContainerStyle={{ padding: 16 }} // estilo del contenedor interno

  // --- Headers y Footers ---
  ListHeaderComponent={<Header />}      // componente arriba de todo
  ListFooterComponent={<Footer />}      // componente abajo de todo
  ListEmptyComponent={<SinResultados />} // cuando data es vacío

  // --- Performance ---
  initialNumToRender={10}              // cuántos renderizar al inicio
  windowSize={5}                       // tamaño del buffer de render

  // --- Refresh (pull to refresh) ---
  refreshing={isLoading}
  onRefresh={() => fetchData()}

  // --- Scroll infinito ---
  onEndReached={() => cargarMas()}
  onEndReachedThreshold={0.5}          // qué tan cerca del final disparar
/>
```

### Ejemplo completo con ListEmptyComponent y separadores

```jsx
import { useState } from 'react';
import { FlatList, View, Text, TextInput, StyleSheet } from 'react-native';

const TAREAS = [
  { id: '1', texto: 'Aprender FlatList', hecho: true },
  { id: '2', texto: 'Hacer la calculadora', hecho: false },
  { id: '3', texto: 'Publicar la app', hecho: false },
];

function ItemTarea({ item }) {
  return (
    <View style={styles.item}>
      <Text style={[styles.texto, item.hecho && styles.textoDone]}>
        {item.hecho ? '✅' : '⬜'} {item.texto}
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
  const [tareas, setTareas] = useState(TAREAS);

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
    backgroundColor: '#F2F2F7',
    paddingTop: 60,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  item: {
    backgroundColor: 'white',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  texto: {
    fontSize: 16,
    color: '#1C1C1E',
  },
  textoDone: {
    textDecorationLine: 'line-through',
    color: '#8E8E93',
  },
  separador: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginLeft: 20,
  },
  vacia: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vaciaTxt: {
    fontSize: 18,
    color: '#8E8E93',
  },
});
```

---

#### Kata rápida — FlatList ⚡

> Tiempo: 12 minutos

Usando el array provisto abajo, construí una `FlatList` que muestre:
- El nombre del personaje en texto grande
- Su especie en texto gris y chico
- Un color de fondo diferente si `status === 'Alive'` (verde claro) vs otro estado (gris)
- Un `ListEmptyComponent` con el mensaje "No se encontraron personajes"

```js
const PERSONAJES = [
  { id: '1', name: 'Rick Sanchez', status: 'Alive', species: 'Human' },
  { id: '2', name: 'Morty Smith', status: 'Alive', species: 'Human' },
  { id: '3', name: 'Summer Smith', status: 'Alive', species: 'Human' },
  { id: '4', name: 'Beth Smith', status: 'Alive', species: 'Human' },
  { id: '5', name: 'Jerry Smith', status: 'Alive', species: 'Human' },
  { id: '6', name: 'Abadango Cluster', status: 'unknown', species: 'Alien' },
];
```

---

## Resumen de la clase

| Concepto | Qué recordar |
|---|---|
| React Native | React + componentes nativos. `div` → `View`, `p` → `Text` |
| Expo | Capa sobre RN que elimina config nativa. Ideal para empezar. |
| StyleSheet | Objetos JS, no CSS. `flexDirection` default es `column`. |
| Flexbox | Idéntico a web salvo el default de `flexDirection`. |
| Button | Más simple, menos customizable. Para demos rápidos. |
| TouchableOpacity | El goto para botones custom en producción. |
| Pressable | Más poder: acceso al estado del press. |
| FlatList | Listas largas con virtualización. Siempre preferir sobre `.map()`. |

---

## Próxima clase

**Proyecto:** Construimos la Calculadora estilo iOS completa →  
Ver `rn-clase-01-calculadora.md`
