import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Mail, 
  Lock, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Facebook, 
  Instagram, 
  User, 
  Briefcase,
  Phone,
  MapPin,
  Camera,
  Upload,
  Check
} from "lucide-react";
import Logo from "./Logo";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, userType?: string, avatar?: string) => void;
  initialMode?: "login" | "register";
}

// Preset animal emoji avatars with beautiful Tailwind gradients
const PRESET_AVATARS = [
  { id: "dog", label: "Cães", emoji: "🐶", gradient: "from-amber-500 to-orange-600 bg-amber-500" },
  { id: "cat", label: "Gatos", emoji: "🐱", gradient: "from-purple-500 to-indigo-600 bg-purple-500" },
  { id: "parrot", label: "Aves", emoji: "🦜", gradient: "from-emerald-400 to-teal-600 bg-emerald-500" },
  { id: "hamster", label: "Roedores", emoji: "🐹", gradient: "from-pink-500 to-rose-600 bg-pink-500" },
];

export default function LoginModal({ 
  isOpen, 
  onClose, 
  onLoginSuccess, 
  initialMode = "login" 
}: LoginModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [registerType, setRegisterType] = useState<"dono" | "cuidador">("dono");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCepLoading, setIsCepLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Caregiver Registration states
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regSpecialty, setRegSpecialty] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);

  // OWNER (Dono de Pet) Registration states
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [ownerCpf, setOwnerCpf] = useState("");
  const [ownerCep, setOwnerCep] = useState("");
  const [ownerStreet, setOwnerStreet] = useState("");
  const [ownerNumber, setOwnerNumber] = useState("");
  const [ownerComplement, setOwnerComplement] = useState("");
  const [ownerBairro, setOwnerBairro] = useState("");
  const [ownerCity, setOwnerCity] = useState("");
  const [ownerUf, setOwnerUf] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [showOwnerPassword, setShowOwnerPassword] = useState(false);

  // Profile image state (can be a base64 string or preset id)
  const [avatarType, setAvatarType] = useState<"preset" | "uploaded">("preset");
  const [selectedPreset, setSelectedPreset] = useState("dog");
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // OWNER Step Tracker (1 = Owner info, 2 = Pet info)
  const [ownerStep, setOwnerStep] = useState<1 | 2>(1);

  // PETS List & Current Pet form states
  const [registeredPets, setRegisteredPets] = useState<any[]>([]);
  const [petName, setPetName] = useState("");
  const [petSpecies, setPetSpecies] = useState("");
  const [petAge, setPetAge] = useState("");
  const [petNeedsSpecialCare, setPetNeedsSpecialCare] = useState<"Sim" | "Não">("Não");
  const [petSpecialDetails, setPetSpecialDetails] = useState("");
  const [petPhotoType, setPetPhotoType] = useState<"preset" | "uploaded">("preset");
  const [selectedPetPreset, setSelectedPetPreset] = useState("dog");
  const [petUploadedBase64, setPetUploadedBase64] = useState<string | null>(null);

  const petFileInputRef = useRef<HTMLInputElement>(null);

  // Sync mode with trigger prop
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setRegisterType("dono"); // Primary default registration type matches user request
      setErrorMsg("");
      setSuccessMsg("");
      setEmail("");
      setPassword("");
      
      // Reset Caregiver
      setRegName("");
      setRegEmail("");
      setRegSpecialty("");
      setRegPassword("");
      setShowRegPassword(false);

      // Reset Dono
      setOwnerName("");
      setOwnerEmail("");
      setOwnerPhone("");
      setOwnerCpf("");
      setOwnerCep("");
      setOwnerStreet("");
      setOwnerNumber("");
      setOwnerComplement("");
      setOwnerBairro("");
      setOwnerCity("");
      setOwnerUf("");
      setOwnerPassword("");
      setShowOwnerPassword(false);
      setAvatarType("preset");
      setSelectedPreset("dog");
      setUploadedBase64(null);

      // Reset Dono Step System and Pet Fields
      setOwnerStep(1);
      setRegisteredPets([]);
      setPetName("");
      setPetSpecies("");
      setPetAge("");
      setPetNeedsSpecialCare("Não");
      setPetSpecialDetails("");
      setPetPhotoType("preset");
      setSelectedPetPreset("dog");
      setPetUploadedBase64(null);
    }
  }, [isOpen, initialMode]);

  // Mask function for Telephone: (XX) XXXXX-XXXX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, "");
    if (raw.length > 11) raw = raw.slice(0, 11);
    
    let formatted = "";
    if (raw.length > 0) {
      formatted += `(${raw.slice(0, 2)}`;
    }
    if (raw.length > 2) {
      formatted += `) ${raw.slice(2, 7)}`;
    }
    if (raw.length > 7) {
      formatted += `-${raw.slice(7, 11)}`;
    } else if (raw.length > 2) {
      // Just showing numbers if not reached 7 digits yet
      formatted = `(${raw.slice(0, 2)}) ${raw.slice(2)}`;
    } else if (raw.length > 0) {
      formatted = `(${raw}`;
    }
    setOwnerPhone(formatted);
  };

  // Mask function for CPF: XXX.XXX.XXX-XX
  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, "");
    if (raw.length > 11) raw = raw.slice(0, 11);

    let format = raw;
    if (raw.length > 9) {
      format = `${raw.slice(0, 3)}.${raw.slice(3, 6)}.${raw.slice(6, 9)}-${raw.slice(9)}`;
    } else if (raw.length > 6) {
      format = `${raw.slice(0, 3)}.${raw.slice(3, 6)}.${raw.slice(6)}`;
    } else if (raw.length > 3) {
      format = `${raw.slice(0, 3)}.${raw.slice(3)}`;
    }
    setOwnerCpf(format);
  };

  // Simulated cep verification/autofill & CEP mask: XXXXX-XXX
  const handleCepChangeInternal = async (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, "");
    if (raw.length > 8) raw = raw.slice(0, 8);

    let formatted = raw;
    if (raw.length > 5) {
      formatted = `${raw.slice(0, 5)}-${raw.slice(5)}`;
    }
    setOwnerCep(formatted);

    // If CEP is fully typed (8 digits), mock query
    if (raw.length === 8) {
      setIsCepLoading(true);
      setErrorMsg("");
      
      try {
        const response = await fetch(`https://viacep.com.br/ws/${raw}/json/`);
        if (response.ok) {
          const data = await response.json();
          if (!data.erro) {
            setOwnerStreet(data.logradouro || "");
            setOwnerBairro(data.bairro || "");
            setOwnerCity(data.localidade || "");
            setOwnerUf(data.uf || "");
            setIsCepLoading(false);
            return;
          }
        }
      } catch (err) {
        // Fail silent to trigger mock below
      }

      // Prototyping Offline/Fallback Simulator
      setTimeout(() => {
        const value = parseInt(raw) || 0;
        if (value % 3 === 0) {
          setOwnerStreet("Avenida Paulista");
          setOwnerBairro("Bela Vista");
          setOwnerCity("São Paulo");
          setOwnerUf("SP");
        } else if (value % 3 === 1) {
          setOwnerStreet("Rua XV de Novembro");
          setOwnerBairro("Centro");
          setOwnerCity("Curitiba");
          setOwnerUf("PR");
        } else {
          setOwnerStreet("Avenida Atlântica");
          setOwnerBairro("Copacabana");
          setOwnerCity("Rio de Janeiro");
          setOwnerUf("RJ");
        }
        setIsCepLoading(false);
      }, 700);
    }
  };

  // Custom File Uploader logic to Base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedBase64(reader.result as string);
        setAvatarType("uploaded");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTestAccount = (testEmail: string) => {
    setEmail(testEmail);
    setPassword("petcare2026");
    setErrorMsg("");
  };

  const handleSocialLogin = (platform: string) => {
    setIsLoading(true);
    setErrorMsg("");
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(`Cuidador (${platform})`, "caregiver");
      onClose();
    }, 1000);
  };

  // Submit standard login
  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Por favor, preencha todos os campos.");
      return;
    }
    if (!email.includes("@")) {
      setErrorMsg("Insira um endereço de e-mail válido.");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      setIsLoading(false);
      const testEmail = email.toLowerCase();
      
      // Look in custom registered users list (caregivers)
      const caregiversStr = localStorage.getItem("my_pet_registered_users");
      const caregivers = caregiversStr ? JSON.parse(caregiversStr) : [];
      const matchedCarer = caregivers.find(
        (u: any) => u.email === testEmail && u.password === password
      );

      if (matchedCarer) {
        onLoginSuccess(matchedCarer.name, "caregiver");
        onClose();
        return;
      }

      // Look in custom registered owners list
      const ownersStr = localStorage.getItem("my_pet_registered_owners");
      const owners = ownersStr ? JSON.parse(ownersStr) : [];
      const matchedOwner = owners.find(
        (o: any) => o.email === testEmail && o.password === password
      );

      if (matchedOwner) {
        onLoginSuccess(matchedOwner.name, "owner", matchedOwner.avatar);
        onClose();
        return;
      }

      // Check default static test accounts
      if (testEmail === "marieta.souza@meupet.com" && password === "petcare2026") {
        onLoginSuccess("Marieta Souza", "caregiver");
        onClose();
        return;
      }
      if (testEmail === "henrique.silva@meupet.com" && password === "petcare2026") {
        onLoginSuccess("Henrique Silva", "caregiver");
        onClose();
        return;
      }

      // Check if e-mail exists but password incorrect
      const emailExists = caregivers.some((u: any) => u.email === testEmail) || 
                          owners.some((o: any) => o.email === testEmail);
      if (emailExists) {
        setErrorMsg("Senha incorreta para este usuário cadastrado.");
        return;
      }

      // Dynamic fallback for new custom e-mails typed
      let resolvedName = "Cuidador Convidado";
      if (email.includes("marieta")) resolvedName = "Marieta Souza";
      else if (email.includes("henrique")) resolvedName = "Henrique Silva";
      else if (email.includes("bianca")) resolvedName = "Bianca Costa";
      else {
        const prefix = email.split("@")[0];
        resolvedName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
      }

      onLoginSuccess(resolvedName, "caregiver");
      onClose();
    }, 1200);
  };

  // Submit new caregiver registration
  const handleRegisterCaregiverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      setErrorMsg("Por favor, preencha nome, e-mail e senha.");
      return;
    }
    if (!regEmail.includes("@")) {
      setErrorMsg("Por favor, insira um e-mail válido.");
      return;
    }
    if (regPassword.length < 4) {
      setErrorMsg("A senha deve ter pelo menos 4 caracteres.");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      const existingStr = localStorage.getItem("my_pet_registered_users");
      const existing = existingStr ? JSON.parse(existingStr) : [];

      const formattedEmail = regEmail.toLowerCase();
      
      const exists = existing.some((u: any) => u.email === formattedEmail);
      if (exists) {
        setIsLoading(false);
        setErrorMsg("Este e-mail já está cadastrado.");
        return;
      }

      const newCaregiver = {
        name: regName,
        email: formattedEmail,
        password: regPassword,
        specialty: regSpecialty || "Pet Sitter Geral",
        type: "caregiver"
      };

      existing.push(newCaregiver);
      localStorage.setItem("my_pet_registered_users", JSON.stringify(existing));

      setIsLoading(false);
      onLoginSuccess(newCaregiver.name, "caregiver");
      onClose();
    }, 1200);
  };

  // Step 1 check - Advance to Step 2 (Pet Registration)
  const handleGoToStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    // Validations for Step 1
    if (!ownerName || !ownerEmail || !ownerPhone || !ownerCpf || !ownerCep || !ownerStreet || !ownerNumber || !ownerBairro || !ownerCity || !ownerUf || !ownerPassword) {
      setErrorMsg("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    if (!ownerEmail.includes("@")) {
      setErrorMsg("Por favor, insira um e-mail válido.");
      return;
    }
    if (ownerPassword.length < 4) {
      setErrorMsg("A senha deve conter ao menos 4 caracteres.");
      return;
    }

    // Check email uniqueness before proceeding
    const existingStr = localStorage.getItem("my_pet_registered_owners");
    const existing = existingStr ? JSON.parse(existingStr) : [];
    const formattedEmail = ownerEmail.toLowerCase();
    const exists = existing.some((o: any) => o.email === formattedEmail);
    if (exists) {
      setErrorMsg("Este e-mail já está cadastrado.");
      return;
    }

    // Proceed to Step 2!
    setOwnerStep(2);
    resetPetForm();
  };

  // Helper reset for Pet Form
  const resetPetForm = () => {
    setPetName("");
    setPetSpecies("");
    setPetAge("");
    setPetNeedsSpecialCare("Não");
    setPetSpecialDetails("");
    setPetPhotoType("preset");
    setSelectedPetPreset("dog");
    setPetUploadedBase64(null);
  };

  // Pet Custom File Uploader logic to Base64
  const handlePetImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPetUploadedBase64(reader.result as string);
        setPetPhotoType("uploaded");
      };
      reader.readAsDataURL(file);
    }
  };

  // Add pet details to cumulative array
  const handleRegisterAnotherPet = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");

    // Validate current pet form inputs
    if (!petName.trim()) {
      setErrorMsg("Por favor, preencha o nome do seu pet.");
      return;
    }
    if (!petSpecies.trim()) {
      setErrorMsg("Por favor, preencha a espécie do seu pet (ex: Cão, Gato).");
      return;
    }
    if (!petAge.trim()) {
      setErrorMsg("Por favor, preencha a idade do seu pet.");
      return;
    }
    if (petNeedsSpecialCare === "Sim" && !petSpecialDetails.trim()) {
      setErrorMsg("Quais cuidados especiais seu pet necessita? Este campo é obrigatório.");
      return;
    }

    // Determine pet image representation
    let petImageFinal = "🐶";
    if (petPhotoType === "uploaded" && petUploadedBase64) {
      petImageFinal = petUploadedBase64;
    } else {
      const PRESET_PET_MAP: Record<string, string> = {
        dog: "🐶",
        cat: "🐱",
        bird: "🦜",
        hamster: "🐹",
        rabbit: "🐰"
      };
      petImageFinal = PRESET_PET_MAP[selectedPetPreset] || "🐶";
    }

    const newPetObj = {
      id: "registered-pet-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
      name: petName,
      species: petSpecies,
      age: petAge,
      needsSpecialCare: petNeedsSpecialCare,
      specialDetails: petSpecialDetails,
      image: petImageFinal
    };

    setRegisteredPets((curr) => [...curr, newPetObj]);
    resetPetForm();
    setSuccessMsg(`Pet "${newPetObj.name}" incluído! Cadastre outro ou finalize o cadastro.`);
    
    setTimeout(() => {
      setSuccessMsg("");
    }, 4000);
  };

  // Submit Owner + Pet(s) registration form
  const handleFinalizeOwnerRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    let finalPets = [...registeredPets];

    // If active form has some typing, try to validate and append it automatically
    if (petName.trim() || petSpecies.trim() || petAge.trim() || petNeedsSpecialCare === "Sim") {
      if (!petName.trim()) {
        setErrorMsg("Por favor, preencha o nome do seu pet ou limpe os campos para finalizar.");
        return;
      }
      if (!petSpecies.trim()) {
        setErrorMsg("Por favor, preencha a espécie do seu pet (ex: Cão, Gato).");
        return;
      }
      if (!petAge.trim()) {
        setErrorMsg("Por favor, preencha a idade do seu pet.");
        return;
      }
      if (petNeedsSpecialCare === "Sim" && !petSpecialDetails.trim()) {
        setErrorMsg("Quais cuidados especiais seu pet necessita? Este campo é obrigatório.");
        return;
      }

      let petImageFinal = "🐶";
      if (petPhotoType === "uploaded" && petUploadedBase64) {
        petImageFinal = petUploadedBase64;
      } else {
        const PRESET_PET_MAP: Record<string, string> = {
          dog: "🐶",
          cat: "🐱",
          bird: "🦜",
          hamster: "🐹",
          rabbit: "🐰"
        };
        petImageFinal = PRESET_PET_MAP[selectedPetPreset] || "🐶";
      }

      finalPets.push({
        id: "registered-pet-" + Date.now(),
        name: petName,
        species: petSpecies,
        age: petAge,
        needsSpecialCare: petNeedsSpecialCare,
        specialDetails: petSpecialDetails,
        image: petImageFinal
      });
    }

    if (finalPets.length === 0) {
      setErrorMsg("Você precisa cadastrar pelo menos um pet para continuar.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Load current owners
      const existingStr = localStorage.getItem("my_pet_registered_owners");
      const existing = existingStr ? JSON.parse(existingStr) : [];

      const formattedEmail = ownerEmail.toLowerCase();

      // Double-check duplicates
      const exists = existing.some((o: any) => o.email === formattedEmail);
      if (exists) {
        setIsLoading(false);
        setErrorMsg("Este e-mail já está cadastrado.");
        return;
      }

      // Choose profile avatar representation
      let avatarFinal = "🐶";
      if (avatarType === "uploaded" && uploadedBase64) {
        avatarFinal = uploadedBase64;
      } else {
        const matched = PRESET_AVATARS.find(a => a.id === selectedPreset);
        avatarFinal = matched ? matched.emoji : "🐶";
      }

      const newOwner = {
        name: ownerName,
        email: formattedEmail,
        phone: ownerPhone,
        cpf: ownerCpf,
        cep: ownerCep,
        street: ownerStreet,
        number: ownerNumber,
        complement: ownerComplement,
        bairro: ownerBairro,
        city: ownerCity,
        uf: ownerUf,
        password: ownerPassword,
        avatar: avatarFinal,
        type: "owner",
        pets: finalPets
      };

      existing.push(newOwner);
      localStorage.setItem("my_pet_registered_owners", JSON.stringify(existing));

      // Append to top level list of custom pets so they are rendered dynamically in App.tsx
      const existingPetsStr = localStorage.getItem("my_pet_custom_registered_pets");
      const existingPets = existingPetsStr ? JSON.parse(existingPetsStr) : [];
      
      const enrichedPets = finalPets.map((fp) => ({
        id: fp.id,
        name: fp.name,
        type: `${fp.species} (${fp.age})`,
        ownerName: ownerName,
        ownerStatus: "Fim de semana fora",
        location: `Bairro ${ownerBairro || "Centro"}`,
        distance: "Próximo a você",
        statusText: fp.needsSpecialCare === "Sim" ? "Atenção Especial" : "Ativo",
        image: fp.image,
        rating: "5.0",
        needs: fp.needsSpecialCare === "Sim" ? [fp.specialDetails] : ["Carinho diário", "Alimentação básica"],
        bgAccent: fp.needsSpecialCare === "Sim" ? "from-pink-500/10 to-pink-600/5" : "from-emerald-500/10 to-emerald-600/5",
        borderAccent: fp.needsSpecialCare === "Sim" ? "border-pink-500/20" : "border-emerald-500/20"
      }));

      localStorage.setItem("my_pet_custom_registered_pets", JSON.stringify([...existingPets, ...enrichedPets]));

      setIsLoading(false);
      setSuccessMsg("Tutor e Pet(s) cadastrados com sucesso!");
      
      // Automatically log inside app
      setTimeout(() => {
        onLoginSuccess(newOwner.name, "owner", avatarFinal);
        onClose();
      }, 1200);

    }, 1500);
  };

  const activeAvatarEmoji = avatarType === "uploaded" ? null : PRESET_AVATARS.find(a => a.id === selectedPreset)?.emoji || "🐶";
  const activeAvatarGrad = avatarType === "uploaded" ? "" : PRESET_AVATARS.find(a => a.id === selectedPreset)?.gradient || "from-amber-500 to-orange-600";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop screen filter */}
          <motion.div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            id="login-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            className={`relative w-full overflow-hidden rounded-3xl border border-zinc-800 bg-slate-900 shadow-2xl p-6 md:p-8 z-10 transition-all duration-300 max-h-[90vh] overflow-y-auto ${
              mode === "register" ? "max-w-2xl" : "max-w-md"
            }`}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.5 }}
            id="login-modal-box"
          >
            
            {/* Header row */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-900">
              <Logo size="sm" />
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Fechar"
                id="close-login-modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Success messaging */}
            {successMsg && (
              <motion.div
                className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs text-center font-medium flex items-center justify-center gap-1.5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                id="login-success-msg"
              >
                <Check className="w-4 h-4 text-emerald-500" />
                {successMsg}
              </motion.div>
            )}

            {/* Error messaging */}
            {errorMsg && (
              <motion.div
                className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                id="login-error"
              >
                {errorMsg}
              </motion.div>
            )}

            {/* TAB INTERACTIVE RENDER */}
            {mode === "login" ? (
              <div className="space-y-4">
                
                {/* Intro Title */}
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Acesse sua Conta</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Selecione um cuidador fictício abaixo ou digite credenciais cadastradas para testar.
                  </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmitLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-cyan-400 mb-1.5 tracking-widest">
                      // USER_EMAIL_ADDRESS
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                      <input
                        type="email"
                        placeholder="EX: USUARIO@GUARDIAN-TECH.IO"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrorMsg("");
                        }}
                        className="w-full pl-10 pr-4 py-3 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-sm text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                        id="login-email-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-cyan-400 mb-1.5 tracking-widest">
                      // SECURITY_HASH_KEY
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••••"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setErrorMsg("");
                        }}
                        className="w-full pl-10 pr-12 py-3 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-sm text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                        id="login-password-input"
                      />
                      
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-300 transition-colors p-1"
                        title={showPassword ? "Esconder senha" : "Exibir senha"}
                        id="login-toggle-password-visibility"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end pt-0.5">
                    <a
                      href="#forgot"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("O fluxo de redefinição de senha está em desenvolvimento para garantir a segurança dos dados.");
                      }}
                      className="text-xs text-blue-400 hover:text-blue-300 hover:underline font-medium transition-colors font-mono"
                      id="forgot-password-link"
                    >
                      Esqueci minha senha
                    </a>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded-xl font-semibold text-white text-sm transition-colors cursor-pointer shadow-lg shadow-blue-500/15 flex items-center justify-center gap-2 mt-2"
                    id="submit-login"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Autenticando...</span>
                      </>
                    ) : (
                      <span>Entrar</span>
                    )}
                  </button>

                  {/* Register a new account link */}
                  <div className="text-center pt-2">
                    <p className="text-xs text-zinc-400">
                      Ainda não tem conta?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setMode("register");
                          setRegisterType("dono"); // Primary owner registry as requested
                          setErrorMsg("");
                        }}
                        className="text-blue-400 hover:text-blue-300 font-bold hover:underline transition-colors focus:outline-none cursor-pointer"
                        id="register-new-account-link"
                      >
                        Cadastrar nova conta
                      </button>
                    </p>
                  </div>

                  {/* Social Login Brands */}
                  <div className="space-y-3 pt-3 border-t border-zinc-800/60">
                    <div className="relative flex py-1 items-center">
                      <div className="flex-grow border-t border-zinc-805" />
                      <span className="flex-shrink mx-3 text-[10px] text-zinc-500 font-mono tracking-wider uppercase">Ou conecte-se via</span>
                      <div className="flex-grow border-t border-zinc-805" />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Google")}
                        className="py-2.5 px-3 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-800/40 transition-all flex items-center justify-center gap-2 text-xs text-zinc-300 font-medium cursor-pointer hover:border-zinc-700"
                        id="social-login-google"
                      >
                        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        <span className="hidden sm:inline font-sans">Google</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Facebook")}
                        className="py-2.5 px-3 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-800/40 hover:border-zinc-700 transition-all flex items-center justify-center gap-2 text-xs text-zinc-300 font-medium cursor-pointer"
                        id="social-login-facebook"
                      >
                        <Facebook className="w-4 h-4 text-[#1877F2] fill-[#1877F2] flex-shrink-0" />
                        <span className="hidden sm:inline font-sans">Facebook</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Instagram")}
                        className="py-2.5 px-3 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-800/40 hover:border-zinc-700 transition-all flex items-center justify-center gap-2 text-xs text-zinc-300 font-medium cursor-pointer"
                        id="social-login-instagram"
                      >
                        <Instagram className="w-4 h-4 text-[#E4405F] flex-shrink-0" />
                        <span className="hidden sm:inline font-sans">Instagram</span>
                      </button>
                    </div>
                  </div>
                </form>

                {/* Quick Fill Test Accounts Section */}
                <div className="mt-5 pt-4 border-t border-zinc-800/60">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block mb-2 font-semibold">
                    Simuladores de cuidador estáticos rápidos:
                  </span>
                  <div className="grid grid-cols-1 gap-1.5 font-sans">
                    <button
                      type="button"
                      onClick={() => handleTestAccount("marieta.souza@meupet.com")}
                      className="p-2.5 rounded-xl border border-zinc-800 hover:bg-zinc-800/40 text-left transition-all text-xs flex items-center justify-between group cursor-pointer"
                      id="fill-test-marieta"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">👩‍⚕️</span>
                        <div>
                          <p className="font-semibold text-zinc-300 group-hover:text-blue-400 transition-colors">Marieta Souza</p>
                          <p className="text-[9px] text-zinc-500 font-mono">marieta.souza@meupet.com</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-medium bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full font-sans">Golden Retrievers</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTestAccount("henrique.silva@meupet.com")}
                      className="p-2.5 rounded-xl border border-zinc-800 hover:bg-zinc-800/40 text-left transition-all text-xs flex items-center justify-between group cursor-pointer"
                      id="fill-test-henrique"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">👨‍💻</span>
                        <div>
                          <p className="font-semibold text-zinc-300 group-hover:text-blue-400 transition-colors">Henrique Silva</p>
                          <p className="text-[9px] text-zinc-500 font-mono">henrique.silva@meupet.com</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-medium bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full font-sans">Gatos Idosos</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="space-y-5">
                
                {/* Switchable Registration Headers */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-zinc-800/60 pb-3 gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-tight">Crie sua Conta no GUARDIAN TECH</h2>
                    <p className="text-xs text-zinc-400 mt-0.5">Defina seu papel para iniciar em nosso ambiente.</p>
                  </div>
                  
                  {/* Choice Tabs */}
                  <div className="flex p-1 bg-zinc-950 rounded-xl border border-zinc-800/80 self-start text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setRegisterType("dono");
                        setErrorMsg("");
                      }}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        registerType === "dono" 
                          ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" 
                          : "text-zinc-400 hover:text-white"
                      }`}
                      id="register-tab-owner"
                    >
                      Dono de Pet (Tutor)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRegisterType("cuidador");
                        setErrorMsg("");
                      }}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        registerType === "cuidador" 
                          ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" 
                          : "text-zinc-400 hover:text-white"
                      }`}
                      id="register-tab-caregiver"
                    >
                      Cuidador
                    </button>
                  </div>
                </div>

                {/* REGISTER TYPE: DONO DE PET (TUTOR) - DETAILED MULTI-STEP FLOW */}
                {registerType === "dono" ? (
                  ownerStep === 1 ? (
                    <form onSubmit={handleGoToStep2Submit} className="space-y-4 text-xs">
                      
                      {/* PROFILE AVATAR ADDER */}
                      <div className="p-4 bg-zinc-950/60 border border-zinc-800 rounded-2xl flex flex-col md:flex-row items-center gap-4">
                        <div className="relative group">
                          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-md border border-zinc-700/60 overflow-hidden bg-gradient-to-br ${activeAvatarGrad}`}>
                            {avatarType === "uploaded" && uploadedBase64 ? (
                              <img src={uploadedBase64} alt="Pre-visualização" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <span>{activeAvatarEmoji}</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute -bottom-1 -right-1 p-1 bg-blue-600 rounded-lg text-white hover:bg-blue-500 shadow-md transition-transform scale-90 group-hover:scale-100 cursor-pointer"
                            title="Enviar foto real de perfil"
                          >
                            <Camera className="w-3.5 h-3.5" />
                          </button>
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleImageUpload} 
                            accept="image/*" 
                            className="hidden" 
                          />
                        </div>

                        <div className="flex-grow space-y-2 text-center md:text-left">
                          <p className="font-semibold text-zinc-200">Adicione sua Foto de Perfil</p>
                          <p className="text-[10px] text-zinc-500">Envie um arquivo ou selecione uma de nossas fofas mascotes:</p>
                          
                          {/* Mascots List */}
                          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-0.5">
                            {PRESET_AVATARS.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setAvatarType("preset");
                                  setSelectedPreset(p.id);
                                }}
                                className={`px-2 py-1 rounded-xl border text-[10px] flex items-center gap-1 transition-all ${
                                  avatarType === "preset" && selectedPreset === p.id 
                                    ? "border-blue-500 bg-blue-600/10 text-blue-400 font-semibold" 
                                    : "border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400"
                                }`}
                              >
                                <span>{p.emoji}</span>
                                <span>{p.label}</span>
                              </button>
                            ))}
                            
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className={`px-2 py-1 rounded-xl border text-[10px] flex items-center gap-1 transition-all ${
                                avatarType === "uploaded" 
                                  ? "border-blue-500 bg-blue-600/10 text-blue-400 font-semibold" 
                                  : "border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400"
                              }`}
                            >
                              <Upload className="w-3 h-3 text-zinc-400" />
                              <span>Outra foto</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* TWO COLUMN GRID LAYOUT */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Left: General personal states */}
                        <div className="space-y-3.5">
                          <span className="block text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold mb-1 border-b border-cyan-500/30 pb-1">
                            01. // DADOS_PESSOAIS_DE_CADASTRO
                          </span>

                          <div>
                            <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// FULL_OPERATOR_NAME *</label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500" />
                              <input
                                type="text"
                                value={ownerName}
                                onChange={(e) => setOwnerName(e.target.value)}
                                placeholder="EX: NOME DO OPERADOR"
                                className="w-full pl-9 pr-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// COMS_EMAIL_CHANNEL *</label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500" />
                              <input
                                type="email"
                                value={ownerEmail}
                                onChange={(e) => setOwnerEmail(e.target.value)}
                                placeholder="EX: OPERADOR@CHANNELS.IO"
                                className="w-full pl-9 pr-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// TELE_DIAL *</label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500" />
                                <input
                                  type="text"
                                  value={ownerPhone}
                                  onChange={handlePhoneChange}
                                  placeholder="(00) 00000-0000"
                                  className="w-full pl-9 pr-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                  required
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// CNPJ_CPF *</label>
                              <input
                                type="text"
                                value={ownerCpf}
                                onChange={handleCpfChange}
                                placeholder="000.000.000-00"
                                className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// CIPHER_AUTH_KEY *</label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500" />
                              <input
                                type={showOwnerPassword ? "text" : "password"}
                                value={ownerPassword}
                                onChange={(e) => setOwnerPassword(e.target.value)}
                                placeholder="••••••••••••"
                                className="w-full pl-9 pr-10 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => setShowOwnerPassword(!showOwnerPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-300 transition-colors p-0.5"
                              >
                                {showOwnerPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>

                        </div>

                        {/* Right: Address layout */}
                        <div className="space-y-3.5">
                          <span className="block text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold mb-1 border-b border-cyan-500/30 pb-1">
                            02. // GEO_LOCATION_RESIDENCE_NODE
                          </span>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">
                                // POSTAL_ZIP_CEP *
                                {isCepLoading && <span className="text-[9px] text-cyan-400 ml-1.5 animate-pulse font-mono">// RESOLVING...</span>}
                              </label>
                              <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500" />
                                <input
                                  type="text"
                                  value={ownerCep}
                                  onChange={handleCepChangeInternal}
                                  placeholder="00000-000"
                                  className="w-full pl-9 pr-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                  required
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// VIRT_NEIGHBORHOOD *</label>
                              <input
                                type="text"
                                value={ownerBairro}
                                onChange={(e) => setOwnerBairro(e.target.value)}
                                placeholder="EX: BAIRRO CENTRAL NODE"
                                className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// COMS_ROUTE_STREET *</label>
                            <input
                              type="text"
                              value={ownerStreet}
                              onChange={(e) => setOwnerStreet(e.target.value)}
                              placeholder="EX: RUA OU LOGRADOURO PRINCIPAL"
                              className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                              required
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-1">
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// NET_NUM *</label>
                              <input
                                type="text"
                                value={ownerNumber}
                                onChange={(e) => setOwnerNumber(e.target.value)}
                                placeholder="EX: 404"
                                className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                            </div>

                            <div className="col-span-2">
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// COMPLEMENT_STR</label>
                              <input
                                type="text"
                                value={ownerComplement}
                                onChange={(e) => setOwnerComplement(e.target.value)}
                                placeholder="EX: APTO 101"
                                className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2">
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// CITY_NODE *</label>
                              <input
                                type="text"
                                value={ownerCity}
                                onChange={(e) => setOwnerCity(e.target.value)}
                                placeholder="EX: CURITIBA NET"
                                className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                                required
                              />
                            </div>

                            <div className="col-span-1">
                              <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// ZONE_UF *</label>
                              <input
                                type="text"
                                value={ownerUf}
                                onChange={(e) => setOwnerUf(e.target.value.toUpperCase())}
                                placeholder="EX: PR"
                                maxLength={2}
                                className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all text-center uppercase font-mono"
                                required
                              />
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* Submit Owner Registration Button */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded-xl font-bold text-white text-xs transition-colors cursor-pointer shadow-lg shadow-blue-500/15 flex items-center justify-center gap-2 mt-2"
                        id="submit-register-owner"
                      >
                        {isLoading ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <span>Processando Cadastro...</span>
                          </>
                        ) : (
                          <span>Continuar o cadastro</span>
                        )}
                      </button>

                      {/* Back to login */}
                      <div className="text-center pt-1">
                        <p className="text-[11px] text-zinc-400">
                          Já possui uma conta?{" "}
                          <button
                            type="button"
                            onClick={() => {
                              setMode("login");
                              setErrorMsg("");
                            }}
                            className="text-blue-400 hover:text-blue-300 font-semibold hover:underline transition-colors focus:outline-none cursor-pointer font-sans text-xs"
                            id="switch-to-login-link"
                          >
                            Ir para o Login
                          </button>
                        </p>
                      </div>

                    </form>
                  ) : (
                    /* STEP 2: PET REGISTRATION (TELA DE CADASTRO DO PET) */
                    <form onSubmit={handleFinalizeOwnerRegistration} className="space-y-4 text-xs">
                      
                      {/* Form Header */}
                      <div className="p-4 bg-zinc-900 border border-zinc-850 rounded-2xl flex items-center justify-between">
                        <div className="space-y-0.5">
                          <p className="font-bold text-sm text-white">Ficha Cadastral do Pet</p>
                          <p className="text-[10px] text-zinc-400">Cadastre um ou mais pets de estimação para finalizar o seu onboarding.</p>
                        </div>
                        <span className="text-[10px] font-mono bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold px-2.5 py-0.5 rounded-full">
                          Passo 2 de 2
                        </span>
                      </div>

                      {/* List of already added pets during this registration */}
                      {registeredPets.length > 0 && (
                        <div className="p-3 bg-zinc-950 border border-emerald-500/10 rounded-2xl space-y-2">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-emerald-400 font-bold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            Meus pets inclusos no cadastro ({registeredPets.length}):
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {registeredPets.map((pet, idx) => (
                              <div key={pet.id || idx} className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-xl text-[10px] text-zinc-300 font-semibold">
                                <span className="text-sm">{pet.image}</span>
                                <span>{pet.name} ({pet.species}, {pet.age})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* PET PROFILE PIC / AVATAR SELECTOR */}
                      <div className="p-4 bg-zinc-950/60 border border-zinc-800 rounded-2xl flex flex-col md:flex-row items-center gap-4">
                        <div className="relative group">
                          <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-700/60 flex items-center justify-center text-3xl font-bold shadow-md overflow-hidden">
                            {petPhotoType === "uploaded" && petUploadedBase64 ? (
                              <img src={petUploadedBase64} alt="Pre-visualização do pet" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <span>{
                                selectedPetPreset === "dog" ? "🐶" :
                                selectedPetPreset === "cat" ? "🐱" :
                                selectedPetPreset === "bird" ? "🦜" :
                                selectedPetPreset === "hamster" ? "🐹" : "🐰"
                              }</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => petFileInputRef.current?.click()}
                            className="absolute -bottom-1 -right-1 p-1 bg-blue-600 rounded-lg text-white hover:bg-blue-500 shadow-md transition-transform scale-90 group-hover:scale-100 cursor-pointer"
                            title="Enviar foto do pet"
                          >
                            <Camera className="w-3.5 h-3.5" />
                          </button>
                          <input 
                            type="file" 
                            ref={petFileInputRef} 
                            onChange={handlePetImageUpload} 
                            accept="image/*" 
                            className="hidden" 
                          />
                        </div>

                        <div className="flex-grow space-y-2 text-center md:text-left">
                          <p className="font-semibold text-zinc-200">Foto do seu Pet</p>
                          <p className="text-[10px] text-zinc-500">Envie uma foto real ou escolha um mascote ilustrativo:</p>
                          
                          {/* Cute Pet Presets */}
                          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-0.5">
                            {[
                              { id: "dog", label: "Cão", emoji: "🐶" },
                              { id: "cat", label: "Gato", emoji: "🐱" },
                              { id: "bird", label: "Ave", emoji: "🦜" },
                              { id: "hamster", label: "Hamster", emoji: "🐹" },
                              { id: "rabbit", label: "Coelho", emoji: "🐰" },
                            ].map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setPetPhotoType("preset");
                                  setSelectedPetPreset(p.id);
                                }}
                                className={`px-2 py-1 rounded-xl border text-[10px] flex items-center gap-1 transition-all ${
                                  petPhotoType === "preset" && selectedPetPreset === p.id 
                                    ? "border-blue-500 bg-blue-600/10 text-blue-400 font-semibold" 
                                    : "border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400"
                                }`}
                              >
                                <span>{p.emoji}</span>
                                <span>{p.label}</span>
                              </button>
                            ))}
                            
                            <button
                              type="button"
                              onClick={() => petFileInputRef.current?.click()}
                              className={`px-2 py-1 rounded-xl border text-[10px] flex items-center gap-1 transition-all ${
                                petPhotoType === "uploaded" 
                                  ? "border-blue-500 bg-blue-600/10 text-blue-400 font-semibold" 
                                  : "border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400"
                              }`}
                            >
                              <Upload className="w-3 h-3 text-zinc-400" />
                              <span>Outra foto</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* PET FIELD GRIDS */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        <div>
                          <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// COMPANION_UNIT_ID *</label>
                          <input
                            type="text"
                            value={petName}
                            onChange={(e) => setPetName(e.target.value)}
                            placeholder="EX: CODE_NAME MEL"
                            className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                            id="pet-name-input"
                          />
                        </div>

                        <div>
                          <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// COMPANION_CLASS_TYPE *</label>
                          <input
                            type="text"
                            value={petSpecies}
                            onChange={(e) => setPetSpecies(e.target.value)}
                            placeholder="EX: CANINE_GOLDEN, FELINE_PERSA"
                            className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                            id="pet-species-input"
                          />
                        </div>

                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        <div>
                          <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// UNIT_CHRONO_AGE *</label>
                          <input
                            type="text"
                            value={petAge}
                            onChange={(e) => setPetAge(e.target.value)}
                            placeholder="EX: 2_YEAR_CYCLE, 6_MONTHS"
                            className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                            id="pet-age-input"
                          />
                        </div>

                        <div>
                          <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold mb-1.5 tracking-widest">// CRITICAL_MAINTENANCE_REQUIRED *</label>
                          <div className="flex gap-2 p-1 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl">
                            <button
                              type="button"
                              onClick={() => {
                                setPetNeedsSpecialCare("Não");
                                setPetSpecialDetails("");
                              }}
                              className={`flex-1 py-1 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                                petNeedsSpecialCare === "Não"
                                  ? "bg-zinc-800 text-white border border-zinc-700 font-bold"
                                  : "text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              NÃO
                            </button>
                            <button
                              type="button"
                              onClick={() => setPetNeedsSpecialCare("Sim")}
                              className={`flex-1 py-1 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                                petNeedsSpecialCare === "Sim"
                                  ? "bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                                  : "text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              SIM
                            </button>
                          </div>
                        </div>

                      </div>

                      {/* CONDITIONAL FIELD: QUAIS CUIDADOS ESPECIAIS DETAILS -> STRICTLY REQUIRED IF YES */}
                      {petNeedsSpecialCare === "Sim" && (
                        <div className="space-y-1.5">
                          <label className="block text-cyan-400 font-mono text-[10px] uppercase font-bold tracking-widest">
                            <span>// MAINT_INSTRUCTIONS_LOG * <span className="text-rose-400 font-normal font-mono">(REQUIRED IF YES)</span></span>
                          </label>
                          <textarea
                            value={petSpecialDetails}
                            onChange={(e) => setPetSpecialDetails(e.target.value)}
                            rows={3}
                            placeholder="EX: PROTOCOLO_MEDICAO: Aplicar calibrador auditivo às 12:00, fobia de descargas atmosféricas..."
                            className="w-full px-3 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                            required={petNeedsSpecialCare === "Sim"}
                            id="pet-special-care-details"
                          />
                        </div>
                      )}

                      {/* ACTIONS ROW FOR PETS FLOW */}
                      <div className="flex flex-col sm:flex-row items-center gap-2 pt-4 border-t border-zinc-900 mt-4">
                        
                        {/* Go Back button */}
                        <button
                          type="button"
                          onClick={() => {
                            setOwnerStep(1);
                            setErrorMsg("");
                          }}
                          className="w-full sm:w-auto px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-xl font-bold text-xs transition-colors cursor-pointer"
                        >
                          Voltar ao Passo 1
                        </button>

                        <div className="flex-grow" />

                        {/* Add Another Pet Button -> Se selecionou Sim, aparece como opcional ou adicional, mas colocar botão como requisitado */}
                        {petNeedsSpecialCare === "Sim" && (
                          <button
                            type="button"
                            onClick={handleRegisterAnotherPet}
                            className="w-full sm:w-auto px-4 py-3 bg-zinc-950 hover:bg-zinc-800 border border-emerald-500/30 font-bold rounded-xl text-xs text-emerald-400 transition-colors cursor-pointer"
                            id="add-another-pet"
                          >
                            Cadastrar outro pet
                          </button>
                        )}

                        {/* Submit Finish button */}
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded-xl font-bold text-white text-xs transition-colors cursor-pointer shadow-lg shadow-blue-500/15 flex items-center justify-center gap-1.5"
                          id="submit-finalize-owner"
                        >
                          {isLoading ? (
                            <>
                              <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              <span>Finalizando...</span>
                            </>
                          ) : (
                            <span>Finalizar cadastro</span>
                          )}
                        </button>

                      </div>

                    </form>
                  )
                ) : (
                  
                  /* SIMPLE CAREGIVER REGISTRATION */
                  <form onSubmit={handleRegisterCaregiverSubmit} className="space-y-4">
                    
                    <div>
                      <label className="block text-xs font-mono font-bold text-cyan-400 mb-1.5 tracking-widest">
                        // PRIMARY_OPERATOR_NAME
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                        <input
                          type="text"
                          placeholder="EX: AMANDA SILVA"
                          value={regName}
                          onChange={(e) => {
                            setRegName(e.target.value);
                            setErrorMsg("");
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-sm text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                          id="register-name-input"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-cyan-400 mb-1.5 tracking-widest">
                        // COMS_WORK_CHANNEL
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                        <input
                          type="email"
                          placeholder="EX: OPERADOR@WORK-NETWORK.IO"
                          value={regEmail}
                          onChange={(e) => {
                            setRegEmail(e.target.value);
                            setErrorMsg("");
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-sm text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                          id="register-email-input"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-cyan-400 mb-1.5 tracking-widest">
                        // EXPERTISE_SPECIALIZATION_COMS (OPTIONAL)
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                        <input
                          type="text"
                          placeholder="EX: ADESTRADORES, MONITORAMENTO_FELINO"
                          value={regSpecialty}
                          onChange={(e) => {
                            setRegSpecialty(e.target.value);
                            setErrorMsg("");
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-sm text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                          id="register-specialty-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-cyan-400 mb-1.5 tracking-widest">
                        // SECURE_HASH_CIPHER_KEY
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                        <input
                          type={showRegPassword ? "text" : "password"}
                          placeholder="••••••••••••"
                          value={regPassword}
                          onChange={(e) => {
                            setRegPassword(e.target.value);
                            setErrorMsg("");
                          }}
                          className="w-full pl-10 pr-12 py-3 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-sm text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                          id="register-password-input"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-cyan-500 hover:text-cyan-400 transition-colors p-1"
                        >
                          {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Primary Caregiver Registration Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded-xl font-bold text-white text-sm transition-colors cursor-pointer shadow-lg shadow-blue-500/15 flex items-center justify-center gap-2 mt-2"
                      id="submit-register"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Cadastrando sua Conta...</span>
                        </>
                      ) : (
                        <span>Cadastrar-se como Cuidador</span>
                      )}
                    </button>

                    {/* Back to Login */}
                    <div className="text-center pt-2">
                      <p className="text-xs text-zinc-400">
                        Já possui uma conta?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setMode("login");
                            setErrorMsg("");
                          }}
                          className="text-blue-400 hover:text-blue-300 font-bold hover:underline transition-colors focus:outline-none cursor-pointer"
                          id="switch-to-login-link"
                        >
                          Ir para o Login
                        </button>
                      </p>
                    </div>

                  </form>
                )}

              </div>
            )}

            {/* Footer trust badge */}
            <div className="mt-4 flex items-center justify-center gap-1 text-[9px] text-zinc-650">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Simulação de ambiente seguro. Nenhum dado é compartilhado externamente.</span>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
