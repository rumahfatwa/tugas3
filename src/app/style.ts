import { StyleSheet } from "react-native";
import React from "react";




const warna = {
  primary: "#FFB347",
  background: "#F5F5F5",
  card: "#FFFFFF",
  border: "#FFB347",
  teksJudul: "#FFB347",
  teksNama: "#333333",
  teksHarga: "#FFB347",
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: warna.background,
    paddingBottom: 40,
  },

  header: {
    alignItems: "center",
    paddingVertical: 36,
    paddingHorizontal: 20,
    width: "100%",
    backgroundColor: warna.background,
    marginBottom: 16,
  },

  judulTeks: {
    fontSize: 28,
    fontWeight: "bold",
    color: warna.teksJudul,
    textAlign: "center",
    marginBottom: 8,
  },

  subjudul: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
  },

  containerItem: {
    width: "100%",
    paddingHorizontal: 16,
  },

  wriper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
  },

  item: {
    backgroundColor: warna.card,
    borderColor: warna.border,
    borderWidth: 1.5,
    borderRadius: 20,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    overflow: "hidden",
  },

  foto: {
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 10,
  },

  nama: {
    fontSize: 13,
    textAlign: "center",
    fontWeight: "600",
    color: warna.teksNama,
    marginBottom: 4,
  },

  harga: {
    textAlign: "center",
    fontWeight: "bold",
    color: warna.teksHarga,
    fontSize: 14,
    marginBottom: 12,
  },

  tombolWrapper: {
    backgroundColor: warna.primary,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    width: "100%",
  },

  tombol: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default styles;
