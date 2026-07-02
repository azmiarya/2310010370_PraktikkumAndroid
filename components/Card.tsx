import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";

type Props = {
  id: number,
  sumberGambar: string,
  judul: string,
  keterangan: string,
}

const PlaceholderImage = require('@/assets/images/08.jpeg');

export default function Card({ id, sumberGambar, judul, keterangan }: Props) {
  const imageSource = sumberGambar ? { uri: sumberGambar } : PlaceholderImage;
  return (
      <Pressable onPress={() =>
        router.push({
          pathname: "./details/[id]",
          params: { id: id }
        })
      }>
        <View style={styles.panel}>
            <Image style={styles.image} source={imageSource}></Image>
            <View>
                <Text style={styles.textWhite}>{judul}</Text>
                <Text style={styles.textWhiteKecil}>{keterangan}</Text>
            </View>
        </View>
      </Pressable >
    )
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#25292e',
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginEnd: 15,
  },
  textWhiteKecil: {
    fontSize: 12,
    color: '#fff',
    marginLeft: 3,
  },
  textWhite: {
    textAlign: "left",
    fontSize: 23,
    textShadowColor: '#c3005b',
    textShadowRadius: 10,
    color: '#ff0280',
  }
});