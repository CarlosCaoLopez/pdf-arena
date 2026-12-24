# Adaptador de parrocha para pdf-arena. No incluye copia del motor: CMake descarga la etiqueta fijada desde
# el repositorio público y compila la biblioteca estática junto al adaptador. Lo invoca `medir/arena.py compilar`.
#
#   cmake -S medir/adaptadores/parrocha -B lectores/parrocha -DCMAKE_BUILD_TYPE=Release
#   cmake --build lectores/parrocha --parallel
#
# -DPARROCHA_FUENTE=/ruta/al/codigo compila una copia local en lugar de descargarla.
# El motor elige las opciones de compilación según la arquitectura (x86-64: AVX2; Apple Silicon: -mcpu=apple-m1)
# y descarga las fuentes URW base-35 para las 14 fuentes estándar que un PDF no incruste.
cmake_minimum_required(VERSION 3.25)
project(arena_parrocha CXX)

set(PARROCHA_GIT https://github.com/jesus-seijas-sp/parrocha.git CACHE STRING "Repositorio de parrocha")
set(PARROCHA_REF v0.1.13 CACHE STRING "Etiqueta o commit de parrocha")
set(PARROCHA_FUENTE "" CACHE PATH "Código local de parrocha (en lugar de descargarlo)")

include(FetchContent)
if(PARROCHA_FUENTE)
  set(FETCHCONTENT_SOURCE_DIR_PARROCHA ${PARROCHA_FUENTE})
endif()
FetchContent_Declare(
  parrocha
  GIT_REPOSITORY ${PARROCHA_GIT}
  GIT_TAG ${PARROCHA_REF}
  GIT_SHALLOW ON
)
set(PARROCHA_BUILD_TOOLS OFF CACHE BOOL "" FORCE)
set(PARROCHA_FETCH_FONTS ON CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(parrocha)

add_executable(adaptador parrocha.cpp)
set_target_properties(adaptador PROPERTIES
  OUTPUT_NAME parrocha
  CXX_STANDARD 23
  CXX_STANDARD_REQUIRED ON
  CXX_EXTENSIONS OFF
)
target_compile_options(adaptador PRIVATE -O2 -fno-exceptions -fno-rtti)
target_link_libraries(adaptador PRIVATE parrocha::parrocha)
# La versión que se enseña es la etiqueta compilada: la v0.1.13 sigue diciendo «0.1.12» en su CMakeLists.txt.
string(REGEX REPLACE "^v" "" ARENA_VERSION "${PARROCHA_REF}")
target_compile_definitions(adaptador PRIVATE ARENA_VERSION="${ARENA_VERSION}")
