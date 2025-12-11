const printProps = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
  return (props: P) => {
    console.log(props);
    return <WrappedComponent {...props} />
  };
}

export default printProps