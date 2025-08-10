import connectDb from '@/db/connectDb'
import User from '@/models/User'
import PaymentPage from '@/components/PaymentPage'
import { notFound } from 'next/navigation'
console.log("KEY_ID", process.env.KEY_ID)
console.log("KEY_SECRET", process.env.KEY_SECRET)

const Username = async (context) => {
  const params = await context.params  // await params here
  await connectDb()

  const user = await User.findOne({ username: params.username })
  if (!user) {
    notFound()
  }

  return (
    <>
      <PaymentPage username={params.username} />
    </>
  )
}

export default Username
