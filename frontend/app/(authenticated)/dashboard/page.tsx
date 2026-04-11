export default async function UsersPage() {
  const res = await fetch('http://localhost:8080/users', {
    cache: 'no-store'
  })

  const users = await res.json()

  return (
    <div>
      <h1>ユーザー一覧</h1>

      {users.map((user: any) => (
        <div key={user.id}>
          {user.id} : {user.name}
        </div>
      ))}
    </div>
  );
}