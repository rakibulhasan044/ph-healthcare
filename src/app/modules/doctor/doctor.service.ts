import prisma from "../../../shared/prisma";

const updateIntoDb = async (id: string, payload: any) => {
  const { specialties, ...doctorData } = payload;

  console.log("specialties: ", specialties);
  console.log("doctor data: ", doctorData);

  const doctorInfo = await prisma.doctor.findUniqueOrThrow({
    where: {
      id,
    },
  });

  const result = await prisma.$transaction(async (transactionClient) => {
    const updatedDoctorData = await transactionClient.doctor.update({
      where: {
        id,
      },
      data: doctorData,
      include: {
        doctorSpecialties: true,
      },
    });
    for (const specialtiesId of specialties) {
      const createDoctorSpecialties =
        await transactionClient.doctorSpecialties.create({
          data: {
            doctorId: doctorInfo.id,
            specialtiesId: specialtiesId,
          },
        });
    }
    return updatedDoctorData;
  });

  return result;
};

export const DoctorService = {
  updateIntoDb,
};
