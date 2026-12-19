# Adaptador de kret-pdf-engine. No hay copia del motor en este repositorio: CMake lo descarga de su
# repositorio público, en la versión fijada abajo, y lo compila junto al adaptador. Lo invoca
# `medir/arena.py compilar`.
#
#   cmake -S medir/adaptadores/kret-pdf-engine -B lectores/kret-pdf-engine -DCMAKE_BUILD_TYPE=Release
#   cmake --build lectores/kret-pdf-engine
#
# -DKRET_PDF_ENGINE_FUENTE=/ruta/al/codigo compila una copia local en lugar de descargarla.
cmake_minimum_required(VERSION 3.22)
project(arena_kret_pdf_engine C)

set(KRET_PDF_ENGINE_GIT https://github.com/no0bie/kret-pdf-engine.git CACHE STRING "Repositorio de kret-pdf-engine")
set(KRET_PDF_ENGINE_REF arena-5f0974a CACHE STRING "Etiqueta o commit de kret-pdf-engine")
set(KRET_PDF_ENGINE_FUENTE "" CACHE PATH "Código local de kret-pdf-engine (en lugar de descargarlo)")

include(FetchContent)
if(KRET_PDF_ENGINE_FUENTE)
  set(FETCHCONTENT_SOURCE_DIR_KRET_PDF_ENGINE ${KRET_PDF_ENGINE_FUENTE})
endif()
FetchContent_Declare(kret_pdf_engine GIT_REPOSITORY ${KRET_PDF_ENGINE_GIT} GIT_TAG ${KRET_PDF_ENGINE_REF} GIT_SHALLOW ON)
set(KRET_PDF_INSTALL OFF CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(kret_pdf_engine)

add_executable(adaptador kret_pdf_engine.c)
set_target_properties(adaptador PROPERTIES
  OUTPUT_NAME kret-pdf-engine
  C_STANDARD 11
  C_STANDARD_REQUIRED ON
  C_EXTENSIONS OFF
)
target_include_directories(adaptador PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/..)
target_link_libraries(adaptador PRIVATE kret_pdf_engine::kret_pdf_engine)
if(NOT WIN32)
  target_link_libraries(adaptador PRIVATE m)
endif()
