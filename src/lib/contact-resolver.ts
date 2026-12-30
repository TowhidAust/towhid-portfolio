import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/lib/contact-schema";

export const contactResolver = zodResolver(contactSchema);
