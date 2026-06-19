import { Text, View, StyleSheet, ScrollView, useWindowDimensions } from "react-native";
import { Image } from "react-native";
import styles from "./style"


const warna = {
  primary: "#FFB347",
  background: "#F5F5F5",
  card: "#FFFFFF",
  border: "#FFB347",
  teksJudul: "#FFB347",
  teksNama: "#333333",
  teksHarga: "#FFB347",
};


const produk = [
  { nama: "Pizza Pepperoni", harga: "30.000rb" },
  { nama: "Pizza Supreme", harga: "49.000rb" },
  { nama: "Pizza Mengherita", harga: "35.000rb" },
  { nama: "Pizza Kontara", harga: "29.000rb" },
  { nama: "Pizza BBQ Chicken", harga: "42.000rb" },
  { nama: "Pizza Seafood", harga: "55.000rb" },
];

export default function Index() {
  const { width } = useWindowDimensions();
  const numColumns = width < 600? 1 : width < 900 ? 3 : 4;
  const itemWidth = (width - 48) / numColumns - 16;

  return (
    <ScrollView style={{ backgroundColor: warna.background }}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.judulTeks}>toko pizza ini yang sangat lezat</Text>
          <Text style={styles.subjudul}>jangan lupa makan di sini untuk keperluan perut kalian semua</Text>
        </View>

        {/* Grid */}
        <View style={styles.containerItem}>
          <View style={styles.wriper}>
            {produk.map((p, i) => (
              <View key={i} style={[styles.item, { width: itemWidth }]}>
                <Image
                  source={require("../../assets/images/android-icon-background.png")}
                  style={[styles.foto, { width: "100%", height: itemWidth * 0.9 }]}
                />
                <Text style={styles.nama}>{p.nama}</Text>
                <Text style={styles.harga}>{p.harga}</Text>
                <View style={styles.tombolWrapper}>
                  <Text style={styles.tombol}>Beli</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

