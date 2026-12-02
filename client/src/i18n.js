import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n.use(LanguageDetector).use(initReactI18next).init({
  debug: true,
  lng: "en",
  fallbackLng: "en",
  returnObjects: true,
  resources: {
    en: {
      translation: {
        menu_about: "About me",
        menu_how_i_build: "How I Build Software",
        menu_expertise: "Expertise",
        menu_experience: "Experience",
        menu_contact: "Contact",
        gate_prompt: "continue?",
        gate_yes: "yes",
        gate_no: "no",
        gate_close_fallback: "close this tab to exit",
        continue_action: "continue",
        back_action: "back",
        idle_prompt: "select an option to continue",
        idle_bar: "ready",
        header_about: "about me",
        header_how_i_build: "how I build software",
        header_expertise: "expertise",
        header_experience: "experience",
        header_contact: "contact",
        files: "files",
        projects: "projects",
        about: {
          line1: "Hi! I’m a full-stack web developer with a strong focus on ASP.NET Core and React. Over the past 3+ years, I’ve helped businesses and teams build fast, scalable, and maintainable web applications — from backend APIs to modern frontends.",
          line2: "I’m passionate about writing clean code, building intuitive user interfaces, and solving real-world problems through software. Whether you're launching a new product or need help improving an existing app, I can support you with both hands-on development and technical guidance.",
          line3: "I work with a sharp eye for detail, a strong sense of responsibility, and a deep respect for deadlines. If you're looking for a developer who can combine solid engineering with clear communication, I’d love to hear about your project."
        },
        expertise: {
          backend_dev: {
            title: "Backend developer",
            short_label: "Backend dev",
            description: "Build powerful, scalable backends. I design RESTful APIs using ASP.NET Core, focusing on performance, security, and maintainability."
          },
          frontend_dev: {
            title: "Frontend developer",
            short_label: "Frontend dev",
            description: "Fast, interactive user interfaces. I create dynamic, modern UIs with React, emphasizing responsiveness and clean component architecture."
          },
          databases: {
            title: "Databases",
            short_label: "Database management",
            description: "Robust database integration. I use EF Core to handle data access and migrations, and I design SQL schemas for long-term reliability."
          },
          security: {
            title: "Security",
            short_label: "Security and authentication",
            description: "Secure user access. I implement Identity, JWT tokens, and role-based access control for secure, scalable applications."
          },
          api_design: {
            title: "API design",
            short_label: "API design",
            description: "Smooth backend-frontend workflows. I ensure APIs and UI are seamlessly integrated, using tools like Axios, Fetch, or SignalR when needed."
          },
          dev_ops: {
            title: "DevOps",
            short_label: "DevOps",
            description: "Maintainable architecture. I follow clean architecture principles and organize codebases for team collaboration and long-term growth."
          }
        },
        experience: {
          first: {
            years: "2020-2021",
            company: "Craneoteca Software Solutions",
            description: "Worked as a backend developer. Collaborated on the design and development of restful applications with Java technology. Rivera, Uruguay. www.craneoteca.com"
          },
          second: {
            years: "2021-2022",
            company: "Paigo",
            description: "One year working as a backend developer. Designed and built Java solutions to create financial reports, run periodical processes, and other diverse functionalities. Worked extensively with mysql sentences. Montevideo, Uruguay - www.paigo.com.uy"
          },
          third: {
            years: "2022-2024",
            company: "Nareia Software",
            description: "Worked as a backend developer. Built software API’s using ASP .NET for backend server. Collaborated in mobile development projects using .NET MAUI framework."
          }
        },
        contact: {
          name_label: "Name",
          name_placeholder: "Your name...",
          email_label: "Email",
          email_placeholder: "Your email...",
          phone_label: "Phone",
          phone_placeholder: "+1 (555) 123-4567",
          message_label: "Message",
          message_placeholder: "Write your message here...",
          send: "Send",
          sending_text: "Sending...",
          result_success_label: "SUCCESS",
          result_success_message: "confirmed",
          result_error_label: "ERROR",
          result_error_generic: "Could not send the message.",
          result_continue: "continue"
        },
        protocol: {
          warn_label: "WARNING",
          warn_title: "unverified development process detected",
          warn_body: "solution: access the developer's operating protocol",
          press_enter: "press enter to investigate",
          loading: "loading",
          no_signal: "no signal",
          back: "back",
          steps: {
            "01": {
              label: "PLANNING",
              kicker: "analysis · organization · definition",
              substeps: [
                {
                  title: "Understand the task",
                  blocks: [
                    {
                      items: [
                        "What do I want to achieve?",
                        "What problem am I trying to solve?"
                      ]
                    }
                  ]
                },
                {
                  title: "Organization and visualization",
                  blocks: [
                    {
                      items: [
                        "Identify the flows involved and their dependencies."
                      ]
                    }
                  ]
                },
                {
                  title: "Define the scope",
                  blocks: [
                    {
                      items: [
                        "Which features or components must be changed?",
                        "What falls outside the scope?",
                        "What results do I expect?"
                      ]
                    }
                  ]
                }
              ]
            },
            "02": {
              label: "AI-ASSISTED DEVELOPMENT",
              kicker: "research · planning · implementation",
              substeps: [
                {
                  title: "Research and analysis",
                  blocks: [
                    {
                      items: [
                        "Consult official documentation, files, pages, and reference sites.",
                        "Analyze possible solutions and alternatives.",
                        "Research what is worth doing and what to avoid."
                      ]
                    },
                    {
                      heading: "Scope review:",
                      intro: "Research can reveal new needs or problems that were not considered at the start."
                    }
                  ]
                },
                {
                  title: "AI-Assisted Planning",
                  lead: "Use AI tools to explore alternatives, question decisions, and prepare an implementation plan.",
                  blocks: [
                    {
                      items: [
                        "Provide relevant files, documentation, and references.",
                        "Use Skills to explore and validate ideas.",
                        "Split large tasks into smaller subtasks."
                      ]
                    },
                    {
                      heading: "Tools and Skills:",
                      items: [
                        "Wayfinder",
                        "grill-me",
                        "tospec",
                        "totask",
                        "implementation"
                      ]
                    }
                  ]
                },
                {
                  title: "Implementation",
                  compare: {
                    left: {
                      heading: "Work done by the AI",
                      items: [
                        "Create and modify files.",
                        "Implement functions, components, and services.",
                        "Generate SQL queries, endpoints, and data structures.",
                        "Create automated tests.",
                        "Analyze errors and propose corrections.",
                        "Update technical documentation."
                      ]
                    },
                    right: {
                      heading: "Personal work and supervision",
                      items: [
                        "Review architecture decisions.",
                        "Manage keys, credentials, and environment variables.",
                        "Configure external services and connections to third-party APIs.",
                        "Supervise changes to databases and infrastructure.",
                        "Run operations that require intervention or authorization.",
                        "Review the changes before accepting them."
                      ]
                    }
                  },
                  note: {
                    label: "Important criterion",
                    text: "work in small parts, validate the results of each stage, and avoid implementing large amounts of change without reviewing them."
                  }
                }
              ]
            },
            "03": {
              label: "REVIEW & VALIDATION",
              kicker: "review · testing · documentation",
              substeps: [
                {
                  title: "Code review and testing",
                  blocks: [
                    {
                      heading: "Code review:",
                      items: [
                        "Review the modified files.",
                        "Review the key functions and components.",
                        "Verify that no out-of-scope changes were introduced."
                      ]
                    },
                    {
                      heading: "Testing and validation:",
                      items: [
                        "Create a list of test cases.",
                        "Identify normal scenarios, exceptional scenarios, and expected errors.",
                        "Test the affected flows.",
                        "Check integrations with other services.",
                        "Verify that previous functionality still works.",
                        "Run automated and manual tests."
                      ]
                    }
                  ]
                },
                {
                  title: "Documentation and maintenance",
                  lead: "Keep reference documentation that makes it possible to understand how the project works and to recover information about previous decisions.",
                  blocks: [
                    {
                      items: [
                        "Keep documentation files up to date.",
                        "Document new flows and functionality.",
                        "Record important technical decisions and their reasons."
                      ]
                    }
                  ]
                }
              ]
            }
          }
        }
      }
    },
    es: {
      translation: {
        menu_about: "Sobre mí",
        menu_how_i_build: "Cómo hago software",
        menu_expertise: "Habilidades",
        menu_experience: "Experiencia",
        menu_contact: "Contacto",
        gate_prompt: "¿continuar?",
        gate_yes: "sí",
        gate_no: "no",
        gate_close_fallback: "cierra esta pestaña para salir",
        continue_action: "continuar",
        back_action: "volver",
        idle_prompt: "seleccione una opción para continuar",
        idle_bar: "listo",
        header_about: "sobre mí",
        header_how_i_build: "cómo hago software",
        header_expertise: "habilidades",
        header_experience: "experiencia",
        header_contact: "contacto",
        files: "archivos",
        projects: "proyectos",
        about: {
          line1: "Hola! Soy un desarrollador web full-stack con un fuerte enfoque en ASP.NET Core y React. Durante los últimos tres años, he ayudado a empresas y equipos a crear aplicaciones web rápidas, escalables y fáciles de mantener, desde API backend hasta interfaces frontend modernas.",
          line2: "Me apasiona escribir código limpio, crear interfaces de usuario intuitivas y resolver problemas del mundo real a través del software. Tanto si estás lanzando un nuevo producto como si necesitas ayuda para mejorar una aplicación existente, puedo ayudarte con el desarrollo práctico y la orientación técnica.",
          line3: "Trabajo con gran atención al detalle, un fuerte sentido de la responsabilidad y un profundo respeto por los plazos. Si buscas un desarrollador que combine una sólida ingeniería con una comunicación clara, me encantaría conocer tu proyecto."
        },
        expertise: {
          backend_dev: {
            title: "Desarrollador backend",
            short_label: "Desarroll. backend",
            description: "Cree backends potentes y escalables. Diseño API RESTful utilizando ASP.NET Core, centrándome en el rendimiento, la seguridad y la facilidad de mantenimiento."
          },
          frontend_dev: {
            title: "Desarrollador Frontend",
            short_label: "Desarroll. Frontend",
            description: "Interfaces de usuario rápidas e interactivas. Creo interfaces de usuario dinámicas y modernas con React, haciendo hincapié en la capacidad de respuesta y en una arquitectura de componentes limpia."
          },
          databases: {
            title: "Manejo de bases de datos",
            short_label: "Bases de datos",
            description: "Integración sólida de bases de datos. Utilizo EF Core para gestionar el acceso a los datos y las migraciones, y diseño esquemas SQL para garantizar la fiabilidad a largo plazo."
          },
          security: {
            title: "Seguridad",
            short_label: "Seguridad y autenticación",
            description: "Acceso seguro de los usuarios. Implemento identidad, tokens JWT y control de acceso basado en roles para aplicaciones seguras y escalables."
          },
          api_design: {
            title: "Diseño de API",
            short_label: "Diseño de API",
            description: "Flujos de trabajo fluidos entre el backend y el frontend. Me aseguro de que las API y la interfaz de usuario estén perfectamente integradas, utilizando herramientas como Axios, Fetch o SignalR cuando es necesario."
          },
          dev_ops: {
            title: "DevOps",
            short_label: "DevOps",
            description: "Arquitectura sostenible. Sigo los principios de la arquitectura limpia y organizo los códigos base para facilitar la colaboración en equipo y el crecimiento a largo plazo."
          }
        },
        experience: {
          first: {
            years: "2020-2021",
            company: "Craneoteca Software Solutions",
            description: "Trabajé como desarrollador backend. Colaboré en el diseño y desarrollo de aplicaciones RESTful con tecnología Java. Rivera, Uruguay. www.craneoteca.com"
          },
          second: {
            years: "2021-2022",
            company: "Paigo",
            description: "Un año trabajando como desarrollador backend. Diseñé y creé soluciones Java para generar informes financieros, ejecutar procesos periódicos y otras funciones diversas. Trabajé extensamente con sentencias mysql. Montevideo, Uruguay - www.paigo.com.uy"
          },
          third: {
            years: "2022-2024",
            company: "Nareia Software",
            description: "Trabajé como desarrollador de backend. Creé API de software utilizando ASP .NET para el servidor backend. Colaboré en proyectos de desarrollo móvil utilizando el marco .NET MAUI."
          }
        },
        contact: {
          name_label: "Nombre",
          name_placeholder: "Tu nombre...",
          email_label: "Email",
          email_placeholder: "Tu email...",
          phone_label: "Teléfono",
          phone_placeholder: "+1 (555) 123-4567",
          message_label: "Mensaje",
          message_placeholder: "Escribe tu mensaje aquí...",
          send: "Enviar",
          sending_text: "Enviando...",
          result_success_label: "ÉXITO",
          result_success_message: "confirmado",
          result_error_label: "ERROR",
          result_error_generic: "No se pudo enviar el mensaje.",
          result_continue: "continuar"
        },
        protocol: {
          warn_label: "WARNING",
          warn_title: "unverified development process detected",
          warn_body: "solución: acceder al protocolo operativo del desarrollador",
          press_enter: "pulsa enter para investigar",
          loading: "loading",
          no_signal: "no signal",
          back: "back",
          steps: {
            "01": {
              label: "PLANNING",
              kicker: "análisis · organización · definición",
              substeps: [
                {
                  title: "Entender la tarea",
                  blocks: [
                    {
                      items: [
                        "¿Qué quiero lograr?",
                        "¿Qué problema estoy intentando resolver?"
                      ]
                    }
                  ]
                },
                {
                  title: "Organización y visualización",
                  blocks: [
                    {
                      items: [
                        "Identificar los flujos involucrados y sus dependencias."
                      ]
                    }
                  ]
                },
                {
                  title: "Definir el alcance",
                  blocks: [
                    {
                      items: [
                        "¿Qué funcionalidades o componentes deben modificarse?",
                        "¿Qué queda fuera del alcance?",
                        "¿Qué resultados espero?"
                      ]
                    }
                  ]
                }
              ]
            },
            "02": {
              label: "AI-ASSISTED DEVELOPMENT",
              kicker: "investigación · planificación · implementación",
              substeps: [
                {
                  title: "Investigación y análisis",
                  blocks: [
                    {
                      items: [
                        "Consultar documentación oficial, archivos, páginas y sitios de referencia.",
                        "Analizar posibles soluciones y alternativas.",
                        "Investigar qué conviene hacer y qué evitar."
                      ]
                    },
                    {
                      heading: "Revisión del alcance:",
                      intro: "La investigación puede revelar nuevas necesidades o problemas que no se habían considerado al inicio."
                    }
                  ]
                },
                {
                  title: "AI-Assisted Planning",
                  lead: "Utilizar herramientas de IA para explorar alternativas, cuestionar decisiones y preparar un plan de implementación.",
                  blocks: [
                    {
                      items: [
                        "Proporcionar archivos, documentación y referencias relevantes.",
                        "Utilizar Skills para explorar y validar ideas.",
                        "Dividir tareas grandes en subtareas más pequeñas."
                      ]
                    },
                    {
                      heading: "Herramientas y Skills:",
                      items: [
                        "Wayfinder",
                        "grill-me",
                        "tospec",
                        "totask",
                        "implementation"
                      ]
                    }
                  ]
                },
                {
                  title: "Implementación",
                  compare: {
                    left: {
                      heading: "Trabajo realizado por la IA",
                      items: [
                        "Crear y modificar archivos.",
                        "Implementar funciones, componentes y servicios.",
                        "Generar consultas SQL, endpoints y estructuras de datos.",
                        "Crear pruebas automatizadas.",
                        "Analizar errores y proponer correcciones.",
                        "Actualizar documentación técnica."
                      ]
                    },
                    right: {
                      heading: "Trabajo y supervisión personal",
                      items: [
                        "Revisar las decisiones de arquitectura.",
                        "Gestionar llaves, credenciales y variables de entorno.",
                        "Configurar servicios externos y conexiones con APIs de terceros.",
                        "Supervisar modificaciones en bases de datos e infraestructura.",
                        "Ejecutar operaciones que requieren intervención o autorización.",
                        "Revisar los cambios antes de aceptarlos."
                      ]
                    }
                  },
                  note: {
                    label: "Criterio importante",
                    text: "trabajar en partes pequeñas, validar los resultados de cada etapa y evitar implementar grandes cantidades de cambios sin revisarlos."
                  }
                }
              ]
            },
            "03": {
              label: "REVIEW & VALIDATION",
              kicker: "revisión · testing · documentación",
              substeps: [
                {
                  title: "Revisión de código y testing",
                  blocks: [
                    {
                      heading: "Revisión de código:",
                      items: [
                        "Revisar los archivos modificados.",
                        "Revisar las funciones y componentes clave.",
                        "Verificar que no se hayan introducido cambios fuera del alcance."
                      ]
                    },
                    {
                      heading: "Testing y validación:",
                      items: [
                        "Crear una lista de casos de prueba.",
                        "Identificar escenarios normales, excepcionales y errores esperados.",
                        "Probar los flujos afectados.",
                        "Comprobar las integraciones con otros servicios.",
                        "Verificar que las funcionalidades anteriores sigan funcionando.",
                        "Ejecutar pruebas automatizadas y manuales."
                      ]
                    }
                  ]
                },
                {
                  title: "Documentación y mantenimiento",
                  lead: "Mantener documentación de referencia que permita comprender el funcionamiento del proyecto y recuperar información sobre decisiones anteriores.",
                  blocks: [
                    {
                      items: [
                        "Mantener archivos de documentación actualizados.",
                        "Documentar nuevos flujos y funcionalidades.",
                        "Registrar decisiones técnicas importantes y sus motivos."
                      ]
                    }
                  ]
                }
              ]
            }
          }
        }
      }
    },
    pt: {
      translation: {
        menu_about: "Sobre mim",
        menu_how_i_build: "Como construo software",
        menu_expertise: "Habilidades",
        menu_experience: "Experiência",
        menu_contact: "Contato",
        gate_prompt: "continuar?",
        gate_yes: "sim",
        gate_no: "não",
        gate_close_fallback: "feche esta aba para sair",
        continue_action: "continuar",
        back_action: "voltar",
        idle_prompt: "selecione uma opção para continuar",
        idle_bar: "pronto",
        header_about: "sobre mim",
        header_how_i_build: "como construo software",
        header_expertise: "habilidades",
        header_experience: "experiência",
        header_contact: "contato",
        files: "arquivos",
        projects: "projetos",
        about: {
          line1: "Olá! Sou um desenvolvedor web full-stack com forte foco em ASP.NET Core e React. Nos últimos 3 anos, ajudei empresas e equipes a criar aplicativos web rápidos, escaláveis e fáceis de manter — desde APIs de back-end até front-ends modernos.",
          line2: "Sou apaixonado por escrever código limpo, criar interfaces de usuário intuitivas e resolver problemas do mundo real por meio de software. Se você está lançando um novo produto ou precisa de ajuda para melhorar um aplicativo existente, posso ajudá-lo com desenvolvimento prático e orientação técnica.",
          line3: "Trabalho com um olhar atento aos detalhes, um forte senso de responsabilidade e um profundo respeito pelos prazos. Se você está procurando um desenvolvedor que combine engenharia sólida com comunicação clara, adoraria saber mais sobre o seu projeto."
        },
        expertise: {
          backend_dev: {
            title: "Desenvolvedor backend",
            short_label: "Desenv. backend",
            description: "Crie back-ends poderosos e escaláveis. Eu projeto APIs RESTful usando ASP.NET Core, com foco em desempenho, segurança e facilidade de manutenção."
          },
          frontend_dev: {
            title: "Desenvolvedor Frontend",
            short_label: "Desenvolv. frontend",
            description: "Interfaces de usuário rápidas e interativas. Eu crio interfaces de usuário dinâmicas e modernas com React, enfatizando a capacidade de resposta e uma arquitetura de componentes limpa."
          },
          databases: {
            title: "Bases de dados",
            short_label: "Manipulação de base de dados",
            description: "Integração robusta com bancos de dados. Utilizo o EF Core para lidar com acesso a dados e migrações, e projeto esquemas SQL para garantir confiabilidade a longo prazo."
          },
          security: {
            title: "Segurança",
            short_label: "Segurança e autenticação",
            description: "Acesso seguro do usuário. Eu implemento identidade, tokens JWT e controle de acesso baseado em funções para aplicações seguras e escaláveis."
          },
          api_design: {
            title: "Design da API",
            short_label: "Design de API",
            description: "Fluxos de trabalho backend-frontend tranquilos. Eu garanto que as APIs e a interface do usuário estejam perfeitamente integradas, usando ferramentas como Axios, Fetch ou SignalR quando necessário."
          },
          dev_ops: {
            title: "DevOps",
            short_label: "DevOps",
            description: "Arquitetura sustentável. Eu sigo os princípios da arquitetura limpa e organizo bases de código para colaboração em equipe e crescimento a longo prazo."
          }
        },
        experience: {
          first: {
            years: "2020-2021",
            company: "Craneoteca Software Solutions",
            description: "Trabalhei como desenvolvedor backend. Colaborou no projeto e desenvolvimento de aplicações restful com tecnologia Java. Rivera, Uruguai. www.craneoteca.com"
          },
          second: {
            years: "2021-2022",
            company: "Paigo",
            description: "Um ano trabalhando como desenvolvedor backend. Projetei e construí soluções Java para criar relatórios financeiros, executar processos periódicos e outras funcionalidades diversas. Trabalhei extensivamente com sentenças mysql. Montevidéu, Uruguai - www.paigo.com.uy"
          },
          third: {
            years: "2022-2024",
            company: "Nareia Software",
            description: "Trabalhei como desenvolvedor backend. Criou APIs de software usando ASP .NET para servidor backend. Colaborou em projetos de desenvolvimento móvel usando a estrutura .NET MAUI."
          }
        },
        contact: {
          name_label: "Nome",
          name_placeholder: "Seu nome...",
          email_label: "Email",
          email_placeholder: "Seu email...",
          phone_label: "Telefone",
          phone_placeholder: "+1 (555) 123-4567",
          message_label: "Mensagem",
          message_placeholder: "Escreva sua mensagem aqui...",
          send: "Mandar messagem",
          sending_text: "Mandando messagem...",
          result_success_label: "SUCESSO",
          result_success_message: "confirmado",
          result_error_label: "ERRO",
          result_error_generic: "Não foi possível enviar a mensagem.",
          result_continue: "continuar"
        },
        protocol: {
          warn_label: "WARNING",
          warn_title: "unverified development process detected",
          warn_body: "solução: acessar o protocolo operacional do desenvolvedor",
          loading: "loading",
          press_enter: "pressione enter para investigar",
          no_signal: "no signal",
          back: "back",
          steps: {
            "01": {
              label: "PLANNING",
              kicker: "análise · organização · definição",
              substeps: [
                {
                  title: "Entender a tarefa",
                  blocks: [
                    {
                      items: [
                        "O que quero alcançar?",
                        "Qual problema estou tentando resolver?"
                      ]
                    }
                  ]
                },
                {
                  title: "Organização e visualização",
                  blocks: [
                    {
                      items: [
                        "Identificar os fluxos envolvidos e suas dependências."
                      ]
                    }
                  ]
                },
                {
                  title: "Definir o alcance",
                  blocks: [
                    {
                      items: [
                        "Quais funcionalidades ou componentes devem ser modificados?",
                        "O que fica fora do alcance?",
                        "Quais resultados espero?"
                      ]
                    }
                  ]
                }
              ]
            },
            "02": {
              label: "AI-ASSISTED DEVELOPMENT",
              kicker: "pesquisa · planejamento · implementação",
              substeps: [
                {
                  title: "Pesquisa e análise",
                  blocks: [
                    {
                      items: [
                        "Consultar documentação oficial, arquivos, páginas e sites de referência.",
                        "Analisar possíveis soluções e alternativas.",
                        "Pesquisar o que convém fazer e o que evitar."
                      ]
                    },
                    {
                      heading: "Revisão do alcance:",
                      intro: "A pesquisa pode revelar novas necessidades ou problemas que não tinham sido considerados no início."
                    }
                  ]
                },
                {
                  title: "AI-Assisted Planning",
                  lead: "Usar ferramentas de IA para explorar alternativas, questionar decisões e preparar um plano de implementação.",
                  blocks: [
                    {
                      items: [
                        "Fornecer arquivos, documentação e referências relevantes.",
                        "Usar Skills para explorar e validar ideias.",
                        "Dividir tarefas grandes em subtarefas menores."
                      ]
                    },
                    {
                      heading: "Ferramentas e Skills:",
                      items: [
                        "Wayfinder",
                        "grill-me",
                        "tospec",
                        "totask",
                        "implementation"
                      ]
                    }
                  ]
                },
                {
                  title: "Implementação",
                  compare: {
                    left: {
                      heading: "Trabalho realizado pela IA",
                      items: [
                        "Criar e modificar arquivos.",
                        "Implementar funções, componentes e serviços.",
                        "Gerar consultas SQL, endpoints e estruturas de dados.",
                        "Criar testes automatizados.",
                        "Analisar erros e propor correções.",
                        "Atualizar documentação técnica."
                      ]
                    },
                    right: {
                      heading: "Trabalho e supervisão pessoal",
                      items: [
                        "Revisar as decisões de arquitetura.",
                        "Gerenciar chaves, credenciais e variáveis de ambiente.",
                        "Configurar serviços externos e conexões com APIs de terceiros.",
                        "Supervisionar modificações em bases de dados e infraestrutura.",
                        "Executar operações que exigem intervenção ou autorização.",
                        "Revisar as mudanças antes de aceitá-las."
                      ]
                    }
                  },
                  note: {
                    label: "Critério importante",
                    text: "trabalhar em partes pequenas, validar os resultados de cada etapa e evitar implementar grandes quantidades de mudanças sem revisá-las."
                  }
                }
              ]
            },
            "03": {
              label: "REVIEW & VALIDATION",
              kicker: "revisão · testes · documentação",
              substeps: [
                {
                  title: "Revisão de código e testes",
                  blocks: [
                    {
                      heading: "Revisão de código:",
                      items: [
                        "Revisar os arquivos modificados.",
                        "Revisar as funções e componentes principais.",
                        "Verificar que não tenham sido introduzidas mudanças fora do alcance."
                      ]
                    },
                    {
                      heading: "Testes e validação:",
                      items: [
                        "Criar uma lista de casos de teste.",
                        "Identificar cenários normais, excepcionais e erros esperados.",
                        "Testar os fluxos afetados.",
                        "Comprovar as integrações com outros serviços.",
                        "Verificar que as funcionalidades anteriores continuem funcionando.",
                        "Executar testes automatizados e manuais."
                      ]
                    }
                  ]
                },
                {
                  title: "Documentação e manutenção",
                  lead: "Manter documentação de referência que permita compreender o funcionamento do projeto e recuperar informação sobre decisões anteriores.",
                  blocks: [
                    {
                      items: [
                        "Manter arquivos de documentação atualizados.",
                        "Documentar novos fluxos e funcionalidades.",
                        "Registrar decisões técnicas importantes e seus motivos."
                      ]
                    }
                  ]
                }
              ]
            }
          }
        }
      }
    }
  }
});