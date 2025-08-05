import{View,Text,FlatList,StyleSheet,ActivityIndicator,Image} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from './api/posts';

export default function App() {
    //useQuery é um hook principal do Tanstack Query
    const { data, isLoading, error,isError,isFetching,refetch } = useQuery({
        queryKey: ['posts'], //chave única para identificar a consulta
        queryFn: fetchPosts, //função que busca os dados
    });

    //Exibe uma ActiviyIndicator enquanto os dados estão sendo carregados
    if(isLoading){
        return <ActivityIndicator size="large" style={styles.center}/>
    }

    if(isError){
        return(
            <View style={styles.center}>
                <Text>Error ao buscar os dados</Text>
                <Text>{error.message}</Text>
            </View>
        )
    }

    return(
        <FlatList
            data = {data}
            // keyExtractor={(item)=>item.id.toString()}
            refreshing={isFetching}
            onRefresh={refetch}
            renderItem={({item})=>(
                <View style={styles.item}>
                    <Image source={{uri:item.avatar}} width={200} height={200}/>
                    <Text style={styles.item}>{item.name}</Text>
                    
                </View>
            )}
        />
    )
}

const styles = StyleSheet.create({
    center:{
        flex:1,
        justifyContent:'center',
        alignContent:'center'
    },
    item:{
        padding:16,
        borderBottomWidth:1,
        borderBottomColor:'#ccc'
    },
    title:{
        fontWeight:'bold',
        marginBottom:4
    }
})
