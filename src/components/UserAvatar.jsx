function UserAvatar({ imgUrl }) {
  return (
    <div className="flex justify-center items-center m-2">
      <img className="w-12 h-12 rounded-full object-cover" src={imgUrl} alt="Avatar do usuário" />
    </div>
  )
}

export default UserAvatar;