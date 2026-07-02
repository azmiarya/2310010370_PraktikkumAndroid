import { FlatList, StyleSheet, View } from "react-native";

import Card from "@/components/Card";

const dataCard = require('@/assets/dataCard.json');

export default function Index() {
    return (
        <View style={styles.container}>
            <FlatList
                data={dataCard.posts}
                renderItem={({ item, index }) => (
                    <Card
                        id={item.id}
                        sumberGambar={item.sumberGambar}
                        judul={item.judul}
                        keterangan={item.keterangan}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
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