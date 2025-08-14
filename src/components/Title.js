const Title = ({title, subtitle}) => {
  return (
    <div className="mt-16 pb-12 w-full text-center ">
        <h2 className="text-4xl font-semibold pt-12">{title} <span className="text-cyan-600">{subtitle}</span></h2>
    </div>
  )
}

export default Title