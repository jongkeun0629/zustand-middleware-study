import useUserStore from "../store/userStore";

const AnotherUserAge = () => {
  const name = useUserStore((state) => state.user.name);
  const age = useUserStore((state) => state.user.age);
  const setUser = useUserStore((state) => state.setUser);

  return (
    <input
      type="number"
      value={age}
      onChange={(e) => setUser({ name, age: +e.target.value })}
    />
  );
};

export default AnotherUserAge;
