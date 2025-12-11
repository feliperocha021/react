const ModalFooter = ({ children }: { children: React.ReactNode }) => {
  return (
    <footer className="mt-4 justify-end space-x-2">
      <div>{children}</div>
    </footer>
  )
}

export default ModalFooter