import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Alert, Image } from 'react-native';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState('');
  const [productos, setProductos] = useState([]);

  const agregarProducto = () => {
    // --- MANEJO DE ERROR ---
    if (nombre === '' || precio === '' || imagen === '') {
      Alert.alert("Error", "Por favor, llena todos los campos.");
      return;
    }

    const nuevoProducto = { id: Date.now().toString(), nombre, precio, imagen };
    setProductos([...productos, nuevoProducto]);
    
    // Limpiar campos
    setNombre('');
    setPrecio('');
    setImagen('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registro de Productos</Text>

      <TextInput style={styles.input} placeholder="Nombre del producto" value={nombre} onChangeText={setNombre} />
      <TextInput style={styles.input} placeholder="Precio" value={precio} onChangeText={setPrecio} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="URL de la imagen" value={imagen} onChangeText={setImagen} />

      <TouchableOpacity style={styles.boton} onPress={agregarProducto}>
        <Text style={styles.textoBoton}>AGREGAR PRODUCTO</Text>
      </TouchableOpacity>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // --- MEJORA DE DISEÑO (Tarjetas) ---
          <View style={styles.tarjeta}>
            <Image source={{ uri: item.imagen }} style={styles.imagenTarjeta} />
            <View>
              <Text style={styles.textoNombre}>{item.nombre}</Text>
              <Text style={styles.textoPrecio}>$ {item.precio}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  boton: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
  // Estilos de la tarjeta
  tarjeta: { backgroundColor: '#fff', padding: 10, borderRadius: 10, flexDirection: 'row', alignItems: 'center', marginBottom: 10, elevation: 3 },
  imagenTarjeta: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  textoNombre: { fontSize: 18, fontWeight: '600' },
  textoPrecio: { fontSize: 16, color: '#888' }
});