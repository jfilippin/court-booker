import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity, Text } from 'react-native';

export default function Filters() {
    const sports = [
        { id: '0', name: 'Futebol' },
        { id: '1', name: 'Volei' },
        { id: '2', name: 'Basquete' },
        { id: '3', name: 'Handball' },
        { id: '4', name: 'Baseball' },
    ];
    const [selected, setSelected] = useState<string | null>(null);

    return(
        <View className="mt-[12] pl-[12] pr-[12]">
            <View className="mb-[6]">
                <Text>Filtrar por esporte</Text>
            </View>

            <FlatList
                data={sports}
                keyExtractor={(item) => item.id}
                horizontal
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        key={item.id}
                        onPress={() => setSelected(item.id === selected ? null : item.id)}
                        className={`justify-center rounded-[8] h-12 px-12 mr-2 ${ selected === item.id ? "bg-green-500" : "bg-gray-300"}`}>
                        <Text className="text-center">{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}