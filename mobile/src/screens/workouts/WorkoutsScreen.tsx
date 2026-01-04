import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native"

export default function WorkoutsScreen({ navigation }: any) {
  const workouts = [
    { id: 1, title: "Upper Body Strength", exercises: 8, duration: 45, date: "Today" },
    { id: 2, title: "Lower Body Hypertrophy", exercises: 6, duration: 50, date: "Tomorrow" },
    { id: 3, title: "Full Body Conditioning", exercises: 10, duration: 40, date: "Thu, Jan 5" },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Workouts</Text>
      </View>

      <ScrollView style={styles.content}>
        {workouts.map((workout) => (
          <TouchableOpacity
            key={workout.id}
            style={styles.workoutCard}
            onPress={() => navigation.navigate("WorkoutDetail", { workout })}
          >
            <Text style={styles.workoutTitle}>{workout.title}</Text>
            <Text style={styles.workoutSubtitle}>
              {workout.exercises} exercises • {workout.duration} min
            </Text>
            <Text style={styles.workoutDate}>{workout.date}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F9F9",
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003249",
  },
  content: {
    padding: 24,
  },
  workoutCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  workoutTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#003249",
    marginBottom: 4,
  },
  workoutSubtitle: {
    fontSize: 14,
    color: "#8E8E93",
    marginBottom: 8,
  },
  workoutDate: {
    fontSize: 14,
    color: "#007ACC",
    fontWeight: "500",
  },
})
