import { FlatList, StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';

const MOBILE_DATA = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg",
    price: "$1199",
  },
  {
    id: "2",
    name: "Samsung Galaxy S23",
    image: "https://imgs.search.brave.com/FZCgD1eoFbAAJq-qSbRMzQtG33kVA8_aekz-IQtCm-U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3RhdGljLXNyYy5j/b20vd2Nzc3RvcmUv/SW5kcmFwcmFzdGhh/L2ltYWdlcy9jYXRh/bG9nL21lZGl1bS8v/Y2F0YWxvZy1pbWFn/ZS85NS9NVEEtMTE1/MjQzNTM4L3NhbXN1/bmdfc2Ftc3VuZ19n/YWxheHlfczIzX3Vs/dHJhXzVnX2Z1bGww/MV9mampyb3ZsZS5q/cGc",
    price: "$899",
  },
  {
    id: "3",
    name: "OnePlus 12R",
    image: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12r-1.jpg",
    price: "$699",
  },
  {
    id: "4",
    name: "Xiaomi 14 Ultra",
    image: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-14-ultra-1.jpg",
    price: "$799",
  },
];

const Item = () => {
  return (
    <FlatList
      data={MOBILE_DATA}
      keyExtractor={(item) => item.id}
      numColumns={2}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={[styles.card, { width: 170 }]}> 
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>
      )}
    />
  );
};

export default Item;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    margin: 5,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  price: {
    fontSize: 14,
    color: '#27ae60',
    marginTop: 5,
  },
});
