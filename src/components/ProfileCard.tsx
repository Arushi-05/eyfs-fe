
import { UserProfile } from "../types/profile"
type ProfileCardProps = {
  user: UserProfile
}
const ProfileCard = ({ user
}: ProfileCardProps) => {

  return (
    <div className="hover-3d">
      <figure className="max-w-96 rounded-2xl bg-base-200 shadow-2xl border border-base-300 p-6">
        <div className="flex flex-col items-center text-center space-y-4">


          {/* Name */}
          <h2 className="text-xl font-bold">{user.name}</h2>

          {/* Email */}
          <p className="text-sm text-gray-400">{user.email}</p>

          {/* Habit Count */}
          <div className="mt-2">
            <p className="font-semibold">
              Total Habits: {user.habits.length}
            </p>
          </div>

          {/* Habit List */}
          <ul className="text-sm mt-3 space-y-1 max-h-32 overflow-y-auto">
            {user.habits.map((habit) => (
              <li key={habit.id} className="opacity-80">
                • {habit.name}
              </li>
            ))}
          </ul>

        </div>
      </figure>

      {/* 3D hover divs */}
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  )
}

//     <div className="card bg-base-100 w-96 shadow-xl ring-1 ring-primary/20">

//       <div className="card-body">
//         <h2 className="card-title">{user.name}</h2>

//         <p className="text-sm text-gray-500">{user.email}</p>

//         <p className="mt-2 font-medium">
//           Total Habits: {user.habits.length}
//         </p>

//         <ul className="text-sm mt-2 space-y-1">
//           {user.habits.map((habit) => (
//             <li key={habit.id}>• {habit.name}</li>
//           ))}
//         </ul>


//       </div>
//     </div>
//   )
// }

export default ProfileCard