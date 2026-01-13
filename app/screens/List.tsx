import { View, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { Appbar, Text, Button, Card, DefaultTheme } from 'react-native-paper';
import React, { useEffect, useState } from 'react';
import { FIRESTORE_DB } from '../../FirebaseConfig';
import { addDoc, collection, deleteDoc, onSnapshot, updateDoc,doc, getDocs } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import { Chip, IconButton, MD3Colors } from 'react-native-paper';
import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';


export interface SME {
	title: string;
	done: boolean;
	location: string;
	description: string;
	currentFunds: number;
	goalFunds: number;
	coverImage: string;
	id: string;
}
// export const seedReviews = async () => {
// //     const smeRef = collection(FIRESTORE_DB, "SMES");
// //     const snapshot = await getDocs(smeRef);
//   const smeId = "yJ1rfrWQIssqu2XvVoWh"; // <-- replace with YOUR SME DOC ID

//   const reviews = [
//     {
//       userName: "John Doe",
//       rating: 5,
//       comment: "Amazing business with great potential!",
//       date: new Date(),
//       avatar: "https://i.pravatar.cc/150?img=1",
//     },
//     {
//       userName: "Maria Santos",
//       rating: 4,
//       comment: "Fast growth and delicious products.",
//       date: new Date(),
//       avatar: "https://i.pravatar.cc/150?img=5",
//     },
//   ];

//   for (const review of reviews) {
//     await addDoc(
//       collection(FIRESTORE_DB, "SMES", smeId, "reviews"),
//       review
//     );
//   }

//   console.log("Reviews added!");
// };
// export const addMissingSMEFields = async () => {
//   try {
//     const smeRef = collection(FIRESTORE_DB, "SMES");
//     const snapshot = await getDocs(smeRef);

//     snapshot.forEach(async (docSnap) => {
//       const ref = docSnap.ref;

//       await updateDoc(ref, {
//         yearEstablished: 2018,
//         industry: "Food & Beverage",
//         founder: "Daniel Mercado",
//         employees: 12,
//         portfolioImages: [
//           "https://picsum.photos/400",
//           "https://picsum.photos/401",
//           "https://picsum.photos/402",
//         ],
//         growth: {
//           months: ["Jan", "Feb", "Mar", "Apr", "May"],
//           values: [12000, 14000, 16000, 18000, 22000],
//         },
//       });

//       console.log("Updated:", docSnap.id);
//     });
//   } catch (error) {
//     console.error("Error updating SMEs:", error);
//   }
// };

const List = ({navigation}: any) => {

	const [smes, setSMES] = useState<SME[]>([]);
	const [sme, setSME] = useState('');
	const [loading, setLoading] = useState(true);
	useEffect (() => {
		const smeRef = collection(FIRESTORE_DB,'SMES');
		const subscriber = onSnapshot(smeRef, {
			next: (snapshot) => {
				console.log('UPDATED');
				const smes: any[] = [];
				snapshot.docs.forEach(doc => {
					smes.push({
						id: doc.id,
						...doc.data()
					})
				});
				setSMES(smes);
				setLoading(false); // stop skeleton loading
			},
		});
		//addMissingSMEFields();
		// seedReviews();
		return () => subscriber();
	}, []);
	
	const SkeletonCard = () => (
		<View style={styles.skeletonCard}>
			<View style={styles.skeletonImage} />
			<View style={styles.skeletonLine} />
			<View style={[styles.skeletonLine, { width: "60%" }]} />
		</View>
	);
	const addSME = async () => {
		const doc = await addDoc(collection(FIRESTORE_DB, 'SMES'), 
		{ title: sme, 
			done: false, 
			location: "Auckland", 
			description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. ",
			currentFunds: 10000,
			goalFunds: 25000})
		setSME('');
	}
	
	const renderSME = ({ item }: any) => {
		const ref = doc(FIRESTORE_DB, `SMES/${item.id}`);
		
		const toggleSME = async() => {
			updateDoc(ref, {done: !item.done});				
		}

		const hideSME = async() => {
			deleteDoc(ref);
		}
		return (
			<TouchableOpacity
				style={styles.cardWrapper}
				onPress={() => navigation.navigate("Details", { item })}
				>
				<Card style={styles.card}>
					{/* Image */}
					<Card.Cover
					source={{ uri: item.coverImage }}
					style={styles.cardImage}
					/>

					{/* Title + Location */}
					<Card.Content>
					<Text style={styles.smeTitle}>{item.title}</Text>

					<View style={styles.locationRow}>
						<Ionicons name="location-sharp" size={16} color="#777" />
						<Text style={styles.locationText}>{item.location}</Text>
					</View>

					{/* Description Preview */}
					<Text numberOfLines={2} style={styles.descriptionText}>
						{item.description}
					</Text>

					{/* Progress section */}
					<View style={styles.fundRow}>
						<Text style={styles.fundRaised}>
						NZD {item.currentFunds.toLocaleString()}
						</Text>
						<Text style={styles.fundGoal}>
						/ {item.goalFunds.toLocaleString()}
						</Text>
					</View>

					<View style={styles.progressBarContainer}>
						<View
						style={[
							styles.progressFill,
							{
								flex: item.currentFunds / item.goalFunds,
							},
						]}
						/>
					</View>
					</Card.Content>

					{/* Buttons */}
					<Card.Actions style={styles.actions}>
					<Button mode="contained-tonal" onPress={() => navigation.navigate("Details", { item })}>
						View Details
					</Button>
					</Card.Actions>
				</Card>
			</TouchableOpacity>
		)
	}
	
	/** Show skeleton while loading */
	if (loading) {
		return (
		<View style={{ marginHorizontal: 20, marginTop: 20 }}>
			<SkeletonCard />
			<SkeletonCard />
			<SkeletonCard />
		</View>
		);
	}
  	return (
		<View style={styles.container}>
			{/* <View style={styles.form}>
				<TextInput placeholder='Add SME' onChangeText={(text: string) => setSME(text)} value={sme}/>
				<Button onPress={addSME} title='Add SME' disabled={sme === ''}/>
			</View> */}
			{smes.length > 0 && (
				<View>
					<FlatList
						data={smes}
						renderItem={(item) => renderSME(item)}
						keyExtractor={(sme: SME) => sme.id}
					/>
				</View>
			)}
		</View>
		// <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
		// 	<Text variant="headlineMedium">Welcome to my Paper App!</Text>
		// 	<Button mode="contained" onPress={() => console.log('Pressed')}>
		// 		Press Me
		// 	</Button>
		// 	<Card style={{ margin: 20 }}>
		// 		<Card.Title title="Card Title" subtitle="Card Subtitle" />
		// 		<Card.Content>
		// 		<Text>This is some content inside a React Native Paper Card.</Text>
		// 		</Card.Content>
		// 	</Card>
		// </View>
	)
}

export default List;

const styles = StyleSheet.create({
	container: {
		marginHorizontal: 20,
	},
	form: {
		marginVertical: 20,
		flexDirection: 'row',
		alignItems: 'center'
	},
	input: {
		flex: 1,
		height: 40,
		borderWidth: 1,
		borderRadius: 4,
		padding: 10,
		backgroundColor: '#fff',
	},
	smeContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#fff',
		padding: 10,
		marginVertical: 4
	},
	smeText: {
		flex: 1,
		paddingHorizontal: 4
	},
	sme: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center'
	},	
	cardTitle: {
		fontSize: 24
	},
	/** Skeleton styles */
	skeletonCard: {
		backgroundColor: "#eee",
		borderRadius: 12,
		marginBottom: 20,
		padding: 15,
	},

	skeletonImage: {
		height: 180,
		backgroundColor: "#dcdcdc",
		borderRadius: 10,
		marginBottom: 15,
	},

	skeletonLine: {
		height: 18,
		backgroundColor: "#dcdcdc",
		borderRadius: 6,
		marginBottom: 10,
		width: "85%",
	},
	cardWrapper: {
		marginBottom: 20,
	},
	card: {
		borderRadius: 16,
		elevation: 3,
		backgroundColor: "#fff",
		overflow: "hidden",
	},
	cardImage: {
		height: 180,
		borderRadius: 12,
		margin: 10,
	},

	smeTitle: {
		fontSize: 22,
		fontWeight: "700",
		marginTop: 5,
	},

	locationRow: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: 4,
	},

	locationText: {
		marginLeft: 4,
		fontSize: 14,
		color: "#777",
	},
	descriptionText: {
		marginTop: 10,
		color: "#444",
		fontSize: 15,
		lineHeight: 20,
	},
	fundRow: {
		flexDirection: "row",
		marginTop: 14,
		alignItems: "center",
	},

	fundRaised: {
		fontSize: 16,
		fontWeight: "bold",
		color: DefaultTheme.colors.primary,
	},
	fundGoal: {
		fontSize: 16,
		marginLeft: 4,
		color: "#555",
	},
	progressBarContainer: {
		width: "100%",
		height: 8,
		backgroundColor: "#e3e3e3",
		borderRadius: 5,
		overflow: "hidden",
		flexDirection: "row",
	},
	progressFill: {
		height: "100%",
		backgroundColor: DefaultTheme.colors.primary,
	},
	actions: {
		justifyContent: "flex-end",
		paddingRight: 20,
		paddingBottom: 10,
	},
})
